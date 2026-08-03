using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Marketplace;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Linq;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItemStatus;

public class UpdateMarketplaceItemStatusCommandHandler : IRequestHandler<UpdateMarketplaceItemStatusCommand, Result<MarketplaceItemDetailDto>>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public UpdateMarketplaceItemStatusCommandHandler(IMarketplaceItemRepository repository, IUnitOfWork unitOfWork, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result<MarketplaceItemDetailDto>> Handle(UpdateMarketplaceItemStatusCommand request, CancellationToken cancellationToken)
    {
        var item = await _repository.GetByIdAsync(request.Data.MarketplaceItemId, cancellationToken, true);
        if (item == null)
        {
            return Result<MarketplaceItemDetailDto>.Failure("Item not found");
        }

        if (item.SellerId != _currentUserService.UserId && !_currentUserService.Roles.Contains("Admin"))
        {
            return Result<MarketplaceItemDetailDto>.Failure("Unauthorized to update status");
        }

        item.UpdateStatus(request.Data.Status);

        if (request.Data.Status == ListingStatus.Sold)
        {
            item.AddDomainEvent(new MarketplaceItemSoldDomainEvent(item.Id, item.Title, item.Price, item.SellerId));
        }

        await _repository.UpdateAsync(item, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        
        var inquiries = item.Inquiries.Select(i => new MarketplaceInquiryDto(
            i.Id, i.MarketplaceItemId, i.ItemTitle, i.BuyerId, i.BuyerName, i.BuyerEmail, i.BuyerPhone, i.Message, i.OfferPrice, i.CreatedAt
        )).ToList();

        var dto = new MarketplaceItemDetailDto(
            item.Id, item.Title, item.Description, item.Price, item.Condition, item.Condition.ToString(),
            item.Category, item.Category.ToString(), item.Location, item.ImageUrls,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault(),
            item.SellerId, item.SellerName, item.Status, item.Status.ToString(),
            item.IsNegotiable, item.ViewsCount, item.CreatedAt, item.SellerEmail, item.SellerPhone,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).ToList() ?? new List<string>(),
            inquiries
        );

        return Result<MarketplaceItemDetailDto>.Success(dto);
    }
}
