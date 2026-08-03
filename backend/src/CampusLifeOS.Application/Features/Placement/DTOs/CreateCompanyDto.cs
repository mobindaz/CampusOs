using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record CreateCompanyDto(string Name, string Website, string Industry, CompanyTier CompanyTier, string ContactPersonName, string ContactEmail, string ContactPhone, string Address, string? LogoUrl = null);
