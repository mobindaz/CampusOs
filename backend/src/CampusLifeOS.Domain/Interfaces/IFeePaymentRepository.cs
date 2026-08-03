using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

public interface IFeePaymentRepository
{
    Task<FeePayment?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<FeePayment?> GetByReceiptNumberAsync(string receiptNumber, CancellationToken cancellationToken = default);
    Task<string> GetNextReceiptNumberAsync(int year, CancellationToken cancellationToken = default);
    Task AddAsync(FeePayment payment, CancellationToken cancellationToken = default);
    Task<FeeStatsModel> GetStatsAsync(CancellationToken cancellationToken = default);
}
