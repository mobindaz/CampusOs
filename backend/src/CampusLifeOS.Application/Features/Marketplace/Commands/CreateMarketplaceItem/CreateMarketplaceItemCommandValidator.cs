using FluentValidation;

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
