using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IFeeInvoiceRepository
{
    Task<FeeInvoice?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default, bool includePayments = false);
    Task<FeeInvoice?> GetByInvoiceNumberAsync(string invoiceNumber, CancellationToken cancellationToken = default);
    Task<(IReadOnlyList<FeeInvoice> Items, int TotalCount)> GetAllAsync(FeeInvoiceSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<FeeInvoice>> GetAllForExportAsync(FeeInvoiceSearchParams searchParams, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<FeeInvoice>> GetStudentLedgerAsync(Guid studentId, CancellationToken cancellationToken = default);
    Task<string> GetNextInvoiceNumberAsync(int year, CancellationToken cancellationToken = default);
    Task AddAsync(FeeInvoice invoice, CancellationToken cancellationToken = default);
    Task AddRangeAsync(IEnumerable<FeeInvoice> invoices, CancellationToken cancellationToken = default);
    Task UpdateAsync(FeeInvoice invoice, CancellationToken cancellationToken = default);
}
