using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.ExportMarketplaceItems;

public record ExportMarketplaceItemsQuery(
    string Format,
    string? SearchTerm = null,
    ItemCategory? Category = null,
    ItemCondition? Condition = null,
    ListingStatus? Status = null,
    decimal? MinPrice = null,
    decimal? MaxPrice = null,
    Guid? SellerId = null
) : IRequest<Result<byte[]>>;
