using FluentValidation;

namespace CampusLifeOS.Application.Features.Departments.Commands.CreateDepartment;

public class CreateDepartmentCommandValidator : AbstractValidator<CreateDepartmentCommand>
{
    public CreateDepartmentCommandValidator()
    {
        RuleFor(v => v.Data.Code)
            .NotEmpty().WithMessage("Code is required.")
            .MinimumLength(2).WithMessage("Code must not be less than 2 characters.")
            .MaximumLength(10).WithMessage("Code must not exceed 10 characters.");

        RuleFor(v => v.Data.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MinimumLength(3).WithMessage("Name must not be less than 3 characters.");

        RuleFor(v => v.Data.ContactEmail)
            .NotEmpty().WithMessage("Email is required.")
            .EmailAddress().WithMessage("Email must be a valid email address.");

        RuleFor(v => v.Data.BuildingName)
            .NotEmpty().WithMessage("Building Name is required.");
    }
}
