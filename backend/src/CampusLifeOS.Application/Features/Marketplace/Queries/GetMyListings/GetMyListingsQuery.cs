using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMyListings;

public record GetMyListingsQuery : IRequest<Result<IReadOnlyList<MarketplaceItemListItemDto>>>;
