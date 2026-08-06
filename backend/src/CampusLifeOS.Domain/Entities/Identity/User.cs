using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Identity;

namespace CampusLifeOS.Domain.Entities.Identity
{
    public class User : AuditableEntity
    {
        public string FirstName { get; private set; } = string.Empty;
        public string LastName { get; private set; } = string.Empty;
        public string Email { get; private set; } = string.Empty;
        public string Username { get; private set; } = string.Empty;
        public string PasswordHash { get; private set; } = string.Empty;
        public string? PhoneNumber { get; private set; }
        public string? ProfilePhotoUrl { get; private set; }
        public bool IsEmailVerified { get; private set; }
        public string? EmailVerificationToken { get; private set; }
        public DateTime? EmailVerificationTokenExpiresAt { get; private set; }
        public string? PasswordResetToken { get; private set; }
        public DateTime? PasswordResetTokenExpiresAt { get; private set; }
        public DateTime? LastLoginAt { get; private set; }
        public int FailedLoginAttempts { get; private set; }
        public DateTime? LockoutEndsAt { get; private set; }
        public UserStatus Status { get; private set; }
        public Guid RoleId { get; private set; }
        
        public Role? Role { get; private set; }
        public ICollection<RefreshToken> RefreshTokens { get; private set; } = new List<RefreshToken>();

        public string FullName => $"{FirstName} {LastName}";

        protected User() { } // EF Core

        public static User Create(string firstName, string lastName, string email, string username, string passwordHash, Guid roleId)
        {
            var user = new User
            {
                FirstName = firstName,
                LastName = lastName,
                Email = email,
                Username = username,
                PasswordHash = passwordHash,
                RoleId = roleId,
                Status = UserStatus.PendingVerification,
                IsEmailVerified = false
            };

            user.AddDomainEvent(new UserCreatedDomainEvent(user.Id, user.Email, user.FullName));
            return user;
        }

        public void SetEmailVerified()
        {
            IsEmailVerified = true;
            EmailVerificationToken = null;
            EmailVerificationTokenExpiresAt = null;
            Status = UserStatus.Active;
        }

        public void SetPasswordResetToken(string token, DateTime expiresAt)
        {
            PasswordResetToken = token;
            PasswordResetTokenExpiresAt = expiresAt;
        }

        public void ClearPasswordResetToken()
        {
            PasswordResetToken = null;
            PasswordResetTokenExpiresAt = null;
        }

        public void UpdatePassword(string passwordHash)
        {
            PasswordHash = passwordHash;
        }

        public void SetEmailVerificationToken(string token, DateTime expiresAt)
        {
            EmailVerificationToken = token;
            EmailVerificationTokenExpiresAt = expiresAt;
        }

        public void RecordLogin()
        {
            LastLoginAt = DateTime.UtcNow;
            FailedLoginAttempts = 0;
            LockoutEndsAt = null;
        }

        public void RecordFailedLogin(int maxAttempts)
        {
            FailedLoginAttempts++;
            if (FailedLoginAttempts >= maxAttempts)
            {
                LockoutEndsAt = DateTime.UtcNow.AddMinutes(15);
            }
        }

        public void AssignRole(Guid roleId)
        {
            RoleId = roleId;
        }

        public void Deactivate()
        {
            Status = UserStatus.Inactive;
        }

        public void Activate()
        {
            Status = UserStatus.Active;
        }

        public void Lock(int durationMinutes = 60)
        {
            LockoutEndsAt = DateTime.UtcNow.AddMinutes(durationMinutes);
        }

        public bool IsLockedOut()
        {
            return LockoutEndsAt.HasValue && LockoutEndsAt.Value > DateTime.UtcNow;
        }
    }
}
