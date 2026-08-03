import os

base_dir = r"C:\Users\user\.gemini\antigravity\scratch\CampusLifeOS\backend\src"

files = {
    r"CampusLifeOS.Application\Features\Marketplace\Commands\CreateMarketplaceItem\CreateMarketplaceItemCommand.cs": """using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.CreateMarketplaceItem;

public record CreateMarketplaceItemCommand(CreateMarketplaceItemDto Data) : IRequest<Result<MarketplaceItemDetailDto>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\CreateMarketplaceItem\CreateMarketplaceItemCommandValidator.cs": """using FluentValidation;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.CreateMarketplaceItem;

public class CreateMarketplaceItemCommandValidator : AbstractValidator<CreateMarketplaceItemCommand>
{
    public CreateMarketplaceItemCommandValidator()
    {
        RuleFor(x => x.Data.Title)
            .NotEmpty().WithMessage("Title is required.")
            .MinimumLength(3).WithMessage("Title must be at least 3 characters long.");

        RuleFor(x => x.Data.Description)
            .NotEmpty().WithMessage("Description is required.")
            .MinimumLength(10).WithMessage("Description must be at least 10 characters long.");

        RuleFor(x => x.Data.Price)
            .GreaterThanOrEqualTo(0).WithMessage("Price must be greater than or equal to 0.");

        RuleFor(x => x.Data.Location)
            .NotEmpty().WithMessage("Location is required.");
            
        RuleFor(x => x.Data.Category)
            .IsInEnum().WithMessage("Invalid category.");
            
        RuleFor(x => x.Data.Condition)
            .IsInEnum().WithMessage("Invalid condition.");
    }
}
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\CreateMarketplaceItem\CreateMarketplaceItemCommandHandler.cs": """using System;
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
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\UpdateMarketplaceItem\UpdateMarketplaceItemCommand.cs": """using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItem;

public record UpdateMarketplaceItemCommand(Guid Id, UpdateMarketplaceItemDto Data) : IRequest<Result<MarketplaceItemDetailDto>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\UpdateMarketplaceItem\UpdateMarketplaceItemCommandHandler.cs": """using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Linq;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItem;

public class UpdateMarketplaceItemCommandHandler : IRequestHandler<UpdateMarketplaceItemCommand, Result<MarketplaceItemDetailDto>>
{
    private readonly IMarketplaceItemRepository _repository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly ICurrentUserService _currentUserService;

    public UpdateMarketplaceItemCommandHandler(IMarketplaceItemRepository repository, IUnitOfWork unitOfWork, ICurrentUserService currentUserService)
    {
        _repository = repository;
        _unitOfWork = unitOfWork;
        _currentUserService = currentUserService;
    }

    public async Task<Result<MarketplaceItemDetailDto>> Handle(UpdateMarketplaceItemCommand request, CancellationToken cancellationToken)
    {
        var item = await _repository.GetByIdAsync(request.Id, cancellationToken, true);
        if (item == null)
        {
            return Result<MarketplaceItemDetailDto>.Failure("Item not found");
        }

        if (item.SellerId != _currentUserService.UserId && !_currentUserService.Roles.Contains("Admin"))
        {
            return Result<MarketplaceItemDetailDto>.Failure("Unauthorized to update this item");
        }

        item.Update(
            request.Data.Title,
            request.Data.Description,
            request.Data.Price,
            request.Data.Condition,
            request.Data.Category,
            request.Data.Location,
            request.Data.IsNegotiable,
            request.Data.ImageUrls
        );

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
    r"CampusLifeOS.Application\Features\Marketplace\Commands\UpdateMarketplaceItemStatus\UpdateMarketplaceItemStatusCommand.cs": """using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.UpdateMarketplaceItemStatus;

public record UpdateMarketplaceItemStatusCommand(UpdateItemStatusDto Data) : IRequest<Result<MarketplaceItemDetailDto>>;
""",
    r"CampusLifeOS.Application\Features\Marketplace\Commands\UpdateMarketplaceItemStatus\UpdateMarketplaceItemStatusCommandHandler.cs": """using System;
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
"""
}

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Batch 3 created successfully.")
