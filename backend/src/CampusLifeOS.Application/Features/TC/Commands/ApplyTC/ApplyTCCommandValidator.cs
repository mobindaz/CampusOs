using FluentValidation;

namespace CampusLifeOS.Application.Features.TC.Commands.ApplyTC;

public class ApplyTCCommandValidator : AbstractValidator<ApplyTCCommand>
{
    public ApplyTCCommandValidator()
    {
        RuleFor(x => x.Data.StudentId)
            .NotEmpty().WithMessage("StudentId is required.");

        RuleFor(x => x.Data.ReasonForLeaving)
            .NotEmpty().WithMessage("Reason for leaving is required.")
            .MinimumLength(5).WithMessage("Reason must be at least 5 characters.")
            .MaximumLength(500).WithMessage("Reason cannot exceed 500 characters.");
    }
}
