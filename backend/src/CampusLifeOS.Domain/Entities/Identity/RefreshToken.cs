using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class RefreshToken : BaseEntity
    {
        public string Token { get; private set; } = string.Empty;
        public DateTime ExpiresAt { get; private set; }
        public Guid UserId { get; private set; }
        public User? User { get; private set; }
        public bool IsRevoked { get; private set; }
        public DateTime? RevokedAt { get; private set; }
        public string? ReplacedByToken { get; private set; }
        public string CreatedByIp { get; private set; } = string.Empty;
        public string? RevokedByIp { get; private set; }
        public string? UserAgent { get; private set; }

        protected RefreshToken() { } // EF Core

        public static RefreshToken Create(string token, Guid userId, DateTime expiresAt, string ip, string? userAgent)
        {
            return new RefreshToken
            {
                Token = token,
                UserId = userId,
                ExpiresAt = expiresAt,
                CreatedByIp = ip,
                UserAgent = userAgent,
                IsRevoked = false
            };
        }

        public void Revoke(string ip, string? replacedByToken = null)
        {
            IsRevoked = true;
            RevokedAt = DateTime.UtcNow;
            RevokedByIp = ip;
            ReplacedByToken = replacedByToken;
        }

        public bool IsExpired => ExpiresAt < DateTime.UtcNow;
        public bool IsActive => !IsRevoked && !IsExpired;
    }
}
