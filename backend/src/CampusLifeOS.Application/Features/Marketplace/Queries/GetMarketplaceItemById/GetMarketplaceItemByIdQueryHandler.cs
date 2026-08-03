using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItemById;

public class GetMarketplaceItemByIdQueryHandler : IRequestHandler<GetMarketplaceItemByIdQuery, Result<MarketplaceItemDetailDto>>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly IUnitOfWork _unitOfWork;

    public GetMarketplaceItemByIdQueryHandler(IMarketplaceItemRepository repository, IUnitOfWork unitOfWork)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<MarketplaceItemDetailDto>> Handle(GetMarketplaceItemByIdQuery request, CancellationToken cancellationToken)
    {
        var item = await _repository.GetByIdAsync(request.Id, cancellationToken, true);
        if (item == null)
            return Result<MarketplaceItemDetailDto>.Failure("Item not found");

        item.IncrementViews();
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
