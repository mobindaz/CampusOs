using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using CampusLifeOS.Application.Common.Interfaces;
using Microsoft.AspNetCore.Http;

namespace CampusLifeOS.Infrastructure.Identity
{
    public class CurrentUserService : ICurrentUserService
    {
        private readonly IHttpContextAccessor _httpContextAccessor;

        public CurrentUserService(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;
        }

        public Guid? UserId
        {
            get
            {
                var userIdString = _httpContextAccessor.HttpContext?.User?.FindFirstValue(ClaimTypes.NameIdentifier) ??
                                   _httpContextAccessor.HttpContext?.User?.FindFirstValue(System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.Sub) ??
                                   _httpContextAccessor.HttpContext?.User?.FindFirstValue("userId");

                if (Guid.TryParse(userIdString, out var userId))
                {
                    return userId;
                }
                return null;
            }
        }

        public string? UserEmail => _httpContextAccessor.HttpContext?.User?.FindFirstValue(ClaimTypes.Email) ??
                                    _httpContextAccessor.HttpContext?.User?.FindFirstValue(System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.Email);

        public string? UserRole => _httpContextAccessor.HttpContext?.User?.FindFirstValue(ClaimTypes.Role);

        public IReadOnlyList<string> Permissions => _httpContextAccessor.HttpContext?.User?.FindAll("permission")
                                                        .Select(c => c.Value).ToList() ?? new List<string>();

        public bool IsAuthenticated => _httpContextAccessor.HttpContext?.User?.Identity?.IsAuthenticated ?? false;

        public string? IpAddress
        {
            get
            {
                if (_httpContextAccessor.HttpContext != null)
                {
                    if (_httpContextAccessor.HttpContext.Request.Headers.TryGetValue("X-Forwarded-For", out var forwardedFor))
                    {
                        return forwardedFor.FirstOrDefault();
                    }
                    return _httpContextAccessor.HttpContext.Connection.RemoteIpAddress?.ToString();
                }
                return null;
            }
        }

        public string? UserAgent => _httpContextAccessor.HttpContext?.Request.Headers["User-Agent"].ToString();
    }
}
