using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Marketplace.DTOs;

public record MarketplaceExportDto(
    string Title,
    string Category,
    string Condition,
    decimal Price,
    string Location,
    string SellerName,
    string Status,
    DateTime CreatedAt
);
