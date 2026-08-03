using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Auth.DTOs
{
    public record CurrentUserDto(
        Guid Id,
        string FirstName,
        string LastName,
        string FullName,
        string Email,
        string Username,
        string Role,
        string? ProfilePhotoUrl,
        IReadOnlyList<string> Permissions);
}
