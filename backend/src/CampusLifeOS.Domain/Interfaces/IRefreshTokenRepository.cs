using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Identity;

namespace CampusLifeOS.Domain.Interfaces
{
    public interface IRefreshTokenRepository
    {
        Task<RefreshToken?> GetByTokenAsync(string token, CancellationToken cancellationToken = default);
        Task<IReadOnlyList<RefreshToken>> GetActiveByUserIdAsync(Guid userId, CancellationToken cancellationToken = default);
        Task AddAsync(RefreshToken token, CancellationToken cancellationToken = default);
        Task UpdateAsync(RefreshToken token, CancellationToken cancellationToken = default);
        Task RevokeAllUserTokensAsync(Guid userId, string ip, CancellationToken cancellationToken = default);
        Task CleanExpiredTokensAsync(CancellationToken cancellationToken = default);
    }
}
