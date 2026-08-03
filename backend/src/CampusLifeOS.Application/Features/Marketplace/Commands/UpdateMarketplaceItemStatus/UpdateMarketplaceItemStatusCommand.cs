using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItemStatus;

public record UpdateMarketplaceItemStatusCommand(UpdateItemStatusDto Data) : IRequest<Result<MarketplaceItemDetailDto>>;
