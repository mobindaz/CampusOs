namespace CampusLifeOS.Domain.Models;

using System;

public record UserLoginStatModel(
    Guid UserId,
    string FullName,
    string Email,
    string Role,
    int LoginCount,
    DateTime LastLoginAt
);
