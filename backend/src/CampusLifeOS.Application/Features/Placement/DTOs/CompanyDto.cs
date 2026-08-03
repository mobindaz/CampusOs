using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record CompanyDto(Guid Id, string Name, string Website, string Industry, CompanyTier CompanyTier, string CompanyTierLabel, string ContactPersonName, string ContactEmail, string ContactPhone, string Address, string? LogoUrl);
