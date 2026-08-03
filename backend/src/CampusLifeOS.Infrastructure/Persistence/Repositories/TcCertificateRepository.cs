using CampusLifeOS.Domain.Entities.TransferCertificate;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

/// <summary>
/// Repository implementation for TcCertificate.
/// </summary>
public class TcCertificateRepository(ApplicationDbContext dbContext) : ITcCertificateRepository
{
    public async Task<string> GetNextCertificateNumberAsync(CancellationToken cancellationToken = default)
    {
        var year = DateTime.UtcNow.Year;
        var prefix = $"CERT-{year}-";
        
        var count = await dbContext.Set<TcCertificate>()
            .Where(x => x.CertificateNumber.StartsWith(prefix))
            .CountAsync(cancellationToken);

        return $"{prefix}{count + 1:D5}";
    }

    public async Task<TcCertificate?> GetByCertificateNumberAsync(string certificateNumber, CancellationToken cancellationToken = default)
    {
        return await dbContext.Set<TcCertificate>()
            .FirstOrDefaultAsync(x => x.CertificateNumber == certificateNumber, cancellationToken);
    }

    public async Task<TcCertificate?> GetByApplicationIdAsync(Guid applicationId, CancellationToken cancellationToken = default)
    {
        return await dbContext.Set<TcCertificate>()
            .FirstOrDefaultAsync(x => x.ApplicationId == applicationId, cancellationToken);
    }

    public async Task AddAsync(TcCertificate certificate, CancellationToken cancellationToken = default)
    {
        await dbContext.Set<TcCertificate>().AddAsync(certificate, cancellationToken);
    }

    public Task UpdateAsync(TcCertificate certificate, CancellationToken cancellationToken = default)
    {
        dbContext.Set<TcCertificate>().Update(certificate);
        return Task.CompletedTask;
    }
}
