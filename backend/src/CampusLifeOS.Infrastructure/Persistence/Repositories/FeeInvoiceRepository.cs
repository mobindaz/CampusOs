using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class FeeInvoiceRepository(DbContext context) : IFeeInvoiceRepository
{
    private readonly DbContext _context = context;

    public async Task<FeeInvoice?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default, bool includePayments = false)
    {
        var query = _context.Set<FeeInvoice>().AsQueryable();
        if (includePayments)
        {
            query = query.Include(x => x.Payments);
        }
        return await query.FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<FeeInvoice?> GetByInvoiceNumberAsync(string invoiceNumber, CancellationToken cancellationToken = default)
    {
        return await _context.Set<FeeInvoice>().FirstOrDefaultAsync(x => x.InvoiceNumber == invoiceNumber, cancellationToken);
    }

    public async Task<(IReadOnlyList<FeeInvoice> Items, int TotalCount)> GetAllAsync(FeeInvoiceSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = ApplyFilters(_context.Set<FeeInvoice>().AsQueryable(), searchParams);
        
        var totalCount = await query.CountAsync(cancellationToken);
        
        var items = await query
            .OrderByDescending(x => x.DueDate)
            .Skip((searchParams.PageNumber - 1) * searchParams.PageSize)
            .Take(searchParams.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<IReadOnlyList<FeeInvoice>> GetAllForExportAsync(FeeInvoiceSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = ApplyFilters(_context.Set<FeeInvoice>().AsQueryable(), searchParams);
        return await query.OrderByDescending(x => x.DueDate).ToListAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<FeeInvoice>> GetStudentLedgerAsync(Guid studentId, CancellationToken cancellationToken = default)
    {
        return await _context.Set<FeeInvoice>()
            .Include(x => x.Payments)
            .Where(x => x.StudentId == studentId)
            .OrderByDescending(x => x.DueDate)
            .ToListAsync(cancellationToken);
    }

    public async Task<string> GetNextInvoiceNumberAsync(int year, CancellationToken cancellationToken = default)
    {
        var count = await _context.Set<FeeInvoice>().CountAsync(x => x.InvoiceNumber.StartsWith($"INV-{year}-"), cancellationToken);
        return $"INV-{year}-{(count + 1):D5}";
    }

    public async Task AddAsync(FeeInvoice invoice, CancellationToken cancellationToken = default)
    {
        await _context.Set<FeeInvoice>().AddAsync(invoice, cancellationToken);
    }

    public async Task AddRangeAsync(IEnumerable<FeeInvoice> invoices, CancellationToken cancellationToken = default)
    {
        await _context.Set<FeeInvoice>().AddRangeAsync(invoices, cancellationToken);
    }

    public Task UpdateAsync(FeeInvoice invoice, CancellationToken cancellationToken = default)
    {
        _context.Set<FeeInvoice>().Update(invoice);
        return Task.CompletedTask;
    }

    private IQueryable<FeeInvoice> ApplyFilters(IQueryable<FeeInvoice> query, FeeInvoiceSearchParams searchParams)
    {
        if (!string.IsNullOrWhiteSpace(searchParams.SearchTerm))
        {
            var term = $"%{searchParams.SearchTerm}%";
            query = query.Where(x => EF.Functions.ILike(x.InvoiceNumber, term) || 
                                     EF.Functions.ILike(x.StudentName, term) || 
                                     EF.Functions.ILike(x.StudentEnrollmentNumber, term));
        }

        if (searchParams.StudentId.HasValue) query = query.Where(x => x.StudentId == searchParams.StudentId.Value);
        if (searchParams.Semester.HasValue) query = query.Where(x => x.Semester == searchParams.Semester.Value);
        if (!string.IsNullOrWhiteSpace(searchParams.AcademicYear)) query = query.Where(x => x.AcademicYear == searchParams.AcademicYear);
        if (searchParams.FeeType.HasValue) query = query.Where(x => x.FeeType == searchParams.FeeType.Value);
        if (searchParams.Status.HasValue) query = query.Where(x => x.Status == searchParams.Status.Value);
        
        if (searchParams.DueDateFrom.HasValue) query = query.Where(x => x.DueDate >= searchParams.DueDateFrom.Value);
        if (searchParams.DueDateTo.HasValue) query = query.Where(x => x.DueDate <= searchParams.DueDateTo.Value);

        return query;
    }
}
