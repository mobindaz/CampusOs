using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItem;

public record UpdateMarketplaceItemCommand(Guid Id, UpdateMarketplaceItemDto Data) : IRequest<Result<MarketplaceItemDetailDto>>;
