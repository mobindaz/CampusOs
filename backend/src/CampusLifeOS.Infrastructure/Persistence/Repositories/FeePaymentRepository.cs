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

public class FeePaymentRepository(DbContext context) : IFeePaymentRepository
{
    private readonly DbContext _context = context;

    public async Task<FeePayment?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _context.Set<FeePayment>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<FeePayment?> GetByReceiptNumberAsync(string receiptNumber, CancellationToken cancellationToken = default)
    {
        return await _context.Set<FeePayment>().FirstOrDefaultAsync(x => x.ReceiptNumber == receiptNumber, cancellationToken);
    }

    public async Task<string> GetNextReceiptNumberAsync(int year, CancellationToken cancellationToken = default)
    {
        var count = await _context.Set<FeePayment>().CountAsync(x => x.ReceiptNumber.StartsWith($"RCP-{year}-"), cancellationToken);
        return $"RCP-{year}-{(count + 1):D5}";
    }

    public async Task AddAsync(FeePayment payment, CancellationToken cancellationToken = default)
    {
        await _context.Set<FeePayment>().AddAsync(payment, cancellationToken);
    }

    public async Task<FeeStatsModel> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var totalBilled = await _context.Set<FeeInvoice>().SumAsync(x => x.NetAmount, cancellationToken);
        var totalCollected = await _context.Set<FeeInvoice>().SumAsync(x => x.PaidAmount, cancellationToken);
        var totalPending = await _context.Set<FeeInvoice>().SumAsync(x => x.DueAmount, cancellationToken);
        var totalOverdue = await _context.Set<FeeInvoice>().Where(x => x.Status == Domain.Enumerations.PaymentStatus.Overdue).SumAsync(x => x.DueAmount, cancellationToken);

        var paymentMethodBreakdown = await _context.Set<FeePayment>()
            .GroupBy(x => x.PaymentMethod)
            .Select(g => new { Method = g.Key.ToString(), Amount = g.Sum(x => x.AmountPaid) })
            .ToDictionaryAsync(x => x.Method, x => x.Amount, cancellationToken);

        var feeTypeBreakdown = await _context.Set<FeeInvoice>()
            .GroupBy(x => x.FeeType)
            .Select(g => new { Type = g.Key.ToString(), Amount = g.Sum(x => x.NetAmount) })
            .ToDictionaryAsync(x => x.Type, x => x.Amount, cancellationToken);

        return new FeeStatsModel(totalBilled, totalCollected, totalPending, totalOverdue, paymentMethodBreakdown, feeTypeBreakdown);
    }
}
