using FluentValidation;

namespace CampusLifeOS.Application.Features.Events.Commands.CreateEvent;

public class CreateEventCommandValidator : AbstractValidator<CreateEventCommand>
{
    public CreateEventCommandValidator()
    {
        RuleFor(x => x.Data.Title)
            .NotEmpty().WithMessage("Title is required.")
            .MinimumLength(5).WithMessage("Title must be at least 5 characters.")
            .MaximumLength(200).WithMessage("Title must not exceed 200 characters.");

        RuleFor(x => x.Data.Description)
            .NotEmpty().WithMessage("Description is required.");

        RuleFor(x => x.Data.Venue)
            .NotEmpty().When(x => !x.Data.IsOnline)
            .WithMessage("Venue is required for offline events.");

        RuleFor(x => x.Data.StartDateTime)
            .LessThan(x => x.Data.EndDateTime).WithMessage("Start date must be before end date.");

        RuleFor(x => x.Data.MaxCapacity)
            .GreaterThan(0).WithMessage("Max capacity must be greater than 0.");
    }
}
