using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.DeleteMarketplaceItem;

public record DeleteMarketplaceItemCommand(Guid Id) : IRequest<Result>;
