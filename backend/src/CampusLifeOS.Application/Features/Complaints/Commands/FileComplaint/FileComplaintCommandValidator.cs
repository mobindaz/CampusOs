using FluentValidation;

namespace CampusLifeOS.Application.Features.Complaints.Commands.FileComplaint;

public class FileComplaintCommandValidator : AbstractValidator<FileComplaintCommand>
{
    public FileComplaintCommandValidator()
    {
        RuleFor(x => x.Data.Title)
            .NotEmpty().WithMessage("Title is required.")
            .MinimumLength(5).WithMessage("Title must be at least 5 characters.")
            .MaximumLength(200).WithMessage("Title must not exceed 200 characters.");

        RuleFor(x => x.Data.Description)
            .NotEmpty().WithMessage("Description is required.")
            .MinimumLength(10).WithMessage("Description must be at least 10 characters.");

        RuleFor(x => x.Data.Category)
            .IsInEnum().WithMessage("Invalid category.");

        RuleFor(x => x.Data.Priority)
            .IsInEnum().WithMessage("Invalid priority.");
    }
}
