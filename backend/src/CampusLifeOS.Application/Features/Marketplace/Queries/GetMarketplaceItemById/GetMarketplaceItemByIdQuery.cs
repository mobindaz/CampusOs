using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItemById;

public record GetMarketplaceItemByIdQuery(Guid Id) : IRequest<Result<MarketplaceItemDetailDto>>;
