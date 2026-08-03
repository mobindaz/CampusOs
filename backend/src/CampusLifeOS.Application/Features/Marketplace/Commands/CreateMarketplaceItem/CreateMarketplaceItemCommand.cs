using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.CreateMarketplaceItem;

public record CreateMarketplaceItemCommand(CreateMarketplaceItemDto Data) : IRequest<Result<MarketplaceItemDetailDto>>;
