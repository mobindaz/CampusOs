using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Identity;
using CampusLifeOS.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories
{
    public class RefreshTokenRepository : IRefreshTokenRepository
    {
        private readonly ApplicationDbContext _dbContext;

        public RefreshTokenRepository(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<RefreshToken?> GetByTokenAsync(string token, CancellationToken cancellationToken = default)
        {
            return await _dbContext.RefreshTokens
                .Include(rt => rt.User)
                    .ThenInclude(u => u!.Role)
                        .ThenInclude(r => r!.RolePermissions)
                            .ThenInclude(rp => rp.Permission)
                .FirstOrDefaultAsync(rt => rt.Token == token, cancellationToken);
        }

        public async Task<IReadOnlyList<RefreshToken>> GetActiveByUserIdAsync(Guid userId, CancellationToken cancellationToken = default)
        {
            return await _dbContext.RefreshTokens
                .Where(rt => rt.UserId == userId && !rt.IsRevoked && rt.ExpiresAt >= DateTime.UtcNow)
                .ToListAsync(cancellationToken);
        }

        public async Task AddAsync(RefreshToken token, CancellationToken cancellationToken = default)
        {
            await _dbContext.RefreshTokens.AddAsync(token, cancellationToken);
        }

        public Task UpdateAsync(RefreshToken token, CancellationToken cancellationToken = default)
        {
            _dbContext.RefreshTokens.Update(token);
            return Task.CompletedTask;
        }

        public async Task RevokeAllUserTokensAsync(Guid userId, string ip, CancellationToken cancellationToken = default)
        {
            var activeTokens = await GetActiveByUserIdAsync(userId, cancellationToken);
            foreach (var token in activeTokens)
            {
                token.Revoke(ip, "Mass Revoke");
            }
        }

        public async Task CleanExpiredTokensAsync(CancellationToken cancellationToken = default)
        {
            var expiredTokens = await _dbContext.RefreshTokens
                .Where(rt => rt.ExpiresAt < DateTime.UtcNow.AddDays(-2)) // clean tokens older than 2 days past expiry
                .ToListAsync(cancellationToken);

            if (expiredTokens.Any())
            {
                _dbContext.RefreshTokens.RemoveRange(expiredTokens);
            }
        }
    }
}
