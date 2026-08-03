import os

base_dir = r"C:\Users\user\.gemini\antigravity\scratch\CampusLifeOS\backend\src"

files = {
    r"CampusLifeOS.Application\Features\Marketplace\Commands\SendMarketplaceInquiry\SendMarketplaceInquiryCommand.cs": """using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.SendMarketplaceInquiry;

public record SendMarketplaceInquiryCommand(SendInquiryDto Data) : IRequest<Result<MarketplaceInquiryDto>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\SendMarketplaceInquiry\SendMarketplaceInquiryCommandHandler.cs": """using System;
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
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\DeleteMarketplaceItem\DeleteMarketplaceItemCommand.cs": """using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.DeleteMarketplaceItem;

public record DeleteMarketplaceItemCommand(Guid Id) : IRequest<Result>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\DeleteMarketplaceItem\DeleteMarketplaceItemCommandHandler.cs": """using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Linq;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.DeleteMarketplaceItem;

public class DeleteMarketplaceItemCommandHandler : IRequestHandler<DeleteMarketplaceItemCommand, Result>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public DeleteMarketplaceItemCommandHandler(IMarketplaceItemRepository repository, IUnitOfWork unitOfWork, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result> Handle(DeleteMarketplaceItemCommand request, CancellationToken cancellationToken)
    {
        var item = await _repository.GetByIdAsync(request.Id, cancellationToken);
        if (item == null)
            return Result.Failure("Item not found");

        if (item.SellerId != _currentUserService.UserId && !_currentUserService.Roles.Contains("Admin"))
            return Result.Failure("Unauthorized to delete this item");

        var deleted = await _repository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!deleted)
            return Result.Failure("Failed to delete item");

        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Result.Success();
    }
}
""",
    r"CampusLifeOS.Application\Features\Marketplace\Queries\GetMarketplaceItems\GetMarketplaceItemsQuery.cs": """using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;
using System;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItems;

public record GetMarketplaceItemsQuery(
    string? SearchTerm = null,
    ItemCategory? Category = null,
    ItemCondition? Condition = null,
    ListingStatus? Status = null,
    decimal? MinPrice = null,
    decimal? MaxPrice = null,
    Guid? SellerId = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true
) : IRequest<Result<PaginatedList<MarketplaceItemListItemDto>>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Queries\GetMarketplaceItems\GetMarketplaceItemsQueryHandler.cs": """using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItems;

public class GetMarketplaceItemsQueryHandler : IRequestHandler<GetMarketplaceItemsQuery, Result<PaginatedList<MarketplaceItemListItemDto>>>
{
    private readonly IMarketplaceItemRepository _repository;

    public GetMarketplaceItemsQueryHandler(IMarketplaceItemRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<PaginatedList<MarketplaceItemListItemDto>>> Handle(GetMarketplaceItemsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new MarketplaceItemSearchParams(
            request.SearchTerm, request.Category, request.Condition, request.Status,
            request.MinPrice, request.MaxPrice, request.SellerId, request.PageNumber,
            request.PageSize, request.SortBy, request.SortDescending
        );

        var (items, totalCount) = await _repository.GetAllAsync(searchParams, cancellationToken);

        var dtos = items.Select(item => new MarketplaceItemListItemDto(
            item.Id, item.Title, item.Description, item.Price, item.Condition, item.Condition.ToString(),
            item.Category, item.Category.ToString(), item.Location, item.ImageUrls,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault(),
            item.SellerId, item.SellerName, item.Status, item.Status.ToString(),
            item.IsNegotiable, item.ViewsCount, item.CreatedAt
        )).ToList();

        var paginatedList = new PaginatedList<MarketplaceItemListItemDto>(dtos, totalCount, request.PageNumber, request.PageSize);

        return Result<PaginatedList<MarketplaceItemListItemDto>>.Success(paginatedList);
    }
}
""",
    r"CampusLifeOS.Application\Features\Marketplace\Queries\GetMarketplaceItemById\GetMarketplaceItemByIdQuery.cs": """using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMarketplaceItemById;

public record GetMarketplaceItemByIdQuery(Guid Id) : IRequest<Result<MarketplaceItemDetailDto>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Queries\GetMarketplaceItemById\GetMarketplaceItemByIdQueryHandler.cs": """using System;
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
""",
    r"CampusLifeOS.Application\Features\Marketplace\Queries\GetMyListings\GetMyListingsQuery.cs": """using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMyListings;

public record GetMyListingsQuery : IRequest<Result<IReadOnlyList<MarketplaceItemListItemDto>>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Queries\GetMyListings\GetMyListingsQueryHandler.cs": """using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.GetMyListings;

public class GetMyListingsQueryHandler : IRequestHandler<GetMyListingsQuery, Result<IReadOnlyList<MarketplaceItemListItemDto>>>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly ICurrentUserService _currentUserService;

    public GetMyListingsQueryHandler(IMarketplaceItemRepository repository, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _currentUserService = currentUserService;
    }

    public async Task<Result<IReadOnlyList<MarketplaceItemListItemDto>>> Handle(GetMyListingsQuery request, CancellationToken cancellationToken)
    {
        var userId = _currentUserService.UserId;
        if (userId == null)
            return Result<IReadOnlyList<MarketplaceItemListItemDto>>.Failure("User is not authenticated");

        var items = await _repository.GetBySellerIdAsync(userId.Value, cancellationToken);

        var dtos = items.Select(item => new MarketplaceItemListItemDto(
            item.Id, item.Title, item.Description, item.Price, item.Condition, item.Condition.ToString(),
            item.Category, item.Category.ToString(), item.Location, item.ImageUrls,
            item.ImageUrls?.Split(',', StringSplitOptions.RemoveEmptyEntries).FirstOrDefault(),
            item.SellerId, item.SellerName, item.Status, item.Status.ToString(),
            item.IsNegotiable, item.ViewsCount, item.CreatedAt
        )).ToList();

        return Result<IReadOnlyList<MarketplaceItemListItemDto>>.Success(dtos);
    }
}
"""
}

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Batch 4 created successfully.")
