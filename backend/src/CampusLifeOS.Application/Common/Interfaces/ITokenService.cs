using System;
using System.Collections.Generic;
using System.Security.Claims;
using CampusLifeOS.Domain.Entities.Identity;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface ITokenService
    {
        string GenerateAccessToken(User user, IList<string> permissions);
        string GenerateRefreshToken();
        ClaimsPrincipal GetPrincipalFromExpiredToken(string token);
        Guid? GetUserIdFromToken(string token);
    }
}
