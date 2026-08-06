using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Admin
{
    public class AuditLog : BaseEntity
    {
        public Guid? UserId { get; private set; }
        public string UserName { get; private set; } = "System";
        public string UserRole { get; private set; } = "Guest";
        public string ActionType { get; private set; } = string.Empty; // Login, Logout, Create, Edit, Delete, Import, Export, Approval, FailedLogin, PasswordReset
        public string Module { get; private set; } = string.Empty;
        public string Description { get; private set; } = string.Empty;
        public string? IpAddress { get; private set; }
        public string? UserAgent { get; private set; }
        public string? TargetEntity { get; private set; }
        public string? TargetEntityId { get; private set; }
        public string? ChangesJson { get; private set; }
        public DateTime Timestamp { get; private set; }

        protected AuditLog() { } // EF Core

        public static AuditLog Create(
            Guid? userId,
            string userName,
            string userRole,
            string actionType,
            string module,
            string description,
            string? ipAddress = null,
            string? userAgent = null,
            string? targetEntity = null,
            string? targetEntityId = null,
            string? changesJson = null)
        {
            return new AuditLog
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                UserName = userName,
                UserRole = userRole,
                ActionType = actionType,
                Module = module,
                Description = description,
                IpAddress = ipAddress,
                UserAgent = userAgent,
                TargetEntity = targetEntity,
                TargetEntityId = targetEntityId,
                ChangesJson = changesJson,
                Timestamp = DateTime.UtcNow
            };
        }
    }
}
