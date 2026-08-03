using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface ICurrentUserService
    {
        Guid? UserId { get; }
        string? UserEmail { get; }
        string? UserRole { get; }
        IReadOnlyList<string> Permissions { get; }
        bool IsAuthenticated { get; }
        string? IpAddress { get; }
        string? UserAgent { get; }
    }
}
