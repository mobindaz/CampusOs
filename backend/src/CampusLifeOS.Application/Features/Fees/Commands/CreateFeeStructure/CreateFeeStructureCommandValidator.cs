using FluentValidation;

namespace CampusLifeOS.Application.Features.Fees.Commands.CreateFeeStructure;

public class CreateFeeStructureCommandValidator : AbstractValidator<CreateFeeStructureCommand>
{
    public CreateFeeStructureCommandValidator()
    {
        RuleFor(x => x.Data.Name).NotEmpty();
        RuleFor(x => x.Data.AcademicYear).NotEmpty();
        RuleFor(x => x.Data.DepartmentId).NotEmpty();
        RuleFor(x => x.Data.DepartmentName).NotEmpty();
        RuleFor(x => x.Data.Amount).GreaterThan(0);
        RuleFor(x => x.Data.Semester).InclusiveBetween(1, 8);
    }
}
