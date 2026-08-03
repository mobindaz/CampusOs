using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Entities.Marketplace;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.SendMarketplaceInquiry;

public class SendMarketplaceInquiryCommandHandler : IRequestHandler<SendMarketplaceInquiryCommand, Result<MarketplaceInquiryDto>>
{
    private readonly IMarketplaceInquiryRepository _inquiryRepository;
    private readonly IMarketplaceItemRepository _itemRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public SendMarketplaceInquiryCommandHandler(IMarketplaceInquiryRepository inquiryRepository, IMarketplaceItemRepository itemRepository, IUnitOfWork unitOfWork, ICurrentUserService currentUserService)
    {
        _inquiryRepository = inquiryRepository;
        _itemRepository = itemRepository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result<MarketplaceInquiryDto>> Handle(SendMarketplaceInquiryCommand request, CancellationToken cancellationToken)
    {
        var item = await _itemRepository.GetByIdAsync(request.Data.MarketplaceItemId, cancellationToken);
        if (item == null)
            return Result<MarketplaceInquiryDto>.Failure("Marketplace item not found");

        var buyerId = _currentUserService.UserId ?? Guid.Empty;
        var buyerName = _currentUserService.UserName ?? "Unknown Buyer";
        var buyerEmail = _currentUserService.UserEmail ?? "unknown@example.com";
        var buyerPhone = _currentUserService.UserPhone ?? "";

        var inquiry = MarketplaceInquiry.Create(
            item.Id,
            item.Title,
            buyerId,
            buyerName,
            buyerEmail,
            buyerPhone,
            request.Data.Message,
            request.Data.OfferPrice
        );

        await _inquiryRepository.AddAsync(inquiry, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new MarketplaceInquiryDto(
            inquiry.Id,
            inquiry.MarketplaceItemId,
            inquiry.ItemTitle,
            inquiry.BuyerId,
            inquiry.BuyerName,
            inquiry.BuyerEmail,
            inquiry.BuyerPhone,
            inquiry.Message,
            inquiry.OfferPrice,
            inquiry.CreatedAt
        );

        return Result<MarketplaceInquiryDto>.Success(dto);
    }
}
