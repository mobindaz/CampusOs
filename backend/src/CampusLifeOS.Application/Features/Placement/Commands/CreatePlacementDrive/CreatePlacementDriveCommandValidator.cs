using FluentValidation;

namespace CampusLifeOS.Application.Features.Placement.Commands.CreatePlacementDrive;

public class CreatePlacementDriveCommandValidator : AbstractValidator<CreatePlacementDriveCommand>
{
    public CreatePlacementDriveCommandValidator()
    {
        RuleFor(v => v.Data.Title).NotEmpty().WithMessage("Title is required.");
        RuleFor(v => v.Data.CompanyId).NotEmpty().WithMessage("Company ID is required.");
        RuleFor(v => v.Data.JobRole).NotEmpty().WithMessage("Job role is required.");
        RuleFor(v => v.Data.WorkLocation).NotEmpty().WithMessage("Work location is required.");
        RuleFor(v => v.Data.CTC).GreaterThan(0).WithMessage("CTC must be greater than 0.");
        RuleFor(v => v.Data.MinimumCGPA).InclusiveBetween(0, 10).WithMessage("Minimum CGPA must be between 0 and 10.");
    }
}
