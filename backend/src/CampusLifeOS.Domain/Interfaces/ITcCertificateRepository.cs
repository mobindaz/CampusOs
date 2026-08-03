using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.TransferCertificate;

namespace CampusLifeOS.Domain.Interfaces;

public interface ITcCertificateRepository
{
    Task<TcCertificate?> GetByIdAsync(Guid id, CancellationToken ct);
    Task<TcCertificate?> GetByCertificateNumberAsync(string number, CancellationToken ct);
    Task<TcCertificate?> GetByApplicationIdAsync(Guid applicationId, CancellationToken ct);
    Task<string> GetNextCertificateNumberAsync(int year, CancellationToken ct);
    Task AddAsync(TcCertificate entity, CancellationToken ct);
    Task UpdateAsync(TcCertificate entity, CancellationToken ct);
}
