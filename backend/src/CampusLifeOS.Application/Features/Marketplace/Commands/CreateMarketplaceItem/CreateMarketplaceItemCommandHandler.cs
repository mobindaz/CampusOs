using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Entities.Marketplace;
using CampusLifeOS.Domain.Events.Marketplace;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using AutoMapper;
using System.Collections.Generic;
using System.Linq;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.CreateMarketplaceItem;

public class CreateMarketplaceItemCommandHandler : IRequestHandler<CreateMarketplaceItemCommand, Result<MarketplaceItemDetailDto>>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public CreateMarketplaceItemCommandHandler(IMarketplaceItemRepository repository, IUnitOfWork unitOfWork, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result<MarketplaceItemDetailDto>> Handle(CreateMarketplaceItemCommand request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId ?? Guid.Empty;
        var userName = _currentUserService.UserName ?? "Unknown";
        var userEmail = _currentUserService.UserEmail ?? "unknown@example.com";
        var userPhone = _currentUserService.UserPhone ?? "";

        var item = MarketplaceItem.Create(
            request.Data.Title,
            request.Data.Description,
            request.Data.Price,
            request.Data.Condition,
            request.Data.Category,
            request.Data.Location,
            userId,
            userName,
            userEmail,
            userPhone,
            request.Data.IsNegotiable,
            request.Data.ImageUrls
        );

        item.AddDomainEvent(new MarketplaceItemListedDomainEvent(item.Id, item.Title, item.Price, item.Category));

        await _repository.AddAsync(item, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new MarketplaceItemDetailDto(
            item.Id, item.Title, item.Description, item.Price, item.Condition, item.Condition.ToString(),
            item.Category, item.Category.ToString(), item.Location, item.ImageUrls,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault(),
            item.SellerId, item.SellerName, item.Status, item.Status.ToString(),
            item.IsNegotiable, item.ViewsCount, item.CreatedAt, item.SellerEmail, item.SellerPhone,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).ToList() ?? new List<string>(),
            new List<MarketplaceInquiryDto>()
        );

        return Result<MarketplaceItemDetailDto>.Success(dto);
    }
}
