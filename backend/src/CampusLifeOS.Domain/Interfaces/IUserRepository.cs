using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Identity;

namespace CampusLifeOS.Domain.Interfaces
{
    public interface IUserRepository
    {
        Task<User?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
        Task<User?> GetByEmailAsync(string email, CancellationToken cancellationToken = default);
        Task<User?> GetByUsernameAsync(string username, CancellationToken cancellationToken = default);
        Task<User?> GetByEmailVerificationTokenAsync(string token, CancellationToken cancellationToken = default);
        Task<User?> GetByPasswordResetTokenAsync(string token, CancellationToken cancellationToken = default);
        Task AddAsync(User user, CancellationToken cancellationToken = default);
        Task UpdateAsync(User user, CancellationToken cancellationToken = default);
        Task<bool> ExistsWithEmailAsync(string email, CancellationToken cancellationToken = default);
        Task<bool> ExistsWithUsernameAsync(string username, CancellationToken cancellationToken = default);
    }
}
