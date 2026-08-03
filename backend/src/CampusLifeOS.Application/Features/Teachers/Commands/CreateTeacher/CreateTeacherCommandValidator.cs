using FluentValidation;

namespace CampusLifeOS.Application.Features.Teachers.Commands.CreateTeacher;

public class CreateTeacherCommandValidator : AbstractValidator<CreateTeacherCommand>
{
    public CreateTeacherCommandValidator()
    {
        RuleFor(x => x.Data.FirstName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.Data.LastName).NotEmpty().MaximumLength(100);
        RuleFor(x => x.Data.Email).NotEmpty().EmailAddress();
        RuleFor(x => x.Data.PhoneNumber).NotEmpty().Matches(@"^[6-9]\d{9}$");
        RuleFor(x => x.Data.DateOfBirth).NotEmpty();
        RuleFor(x => x.Data.DepartmentId).NotEmpty();
        RuleFor(x => x.Data.DepartmentName).NotEmpty();
        RuleFor(x => x.Data.Specialization).NotEmpty();
        RuleFor(x => x.Data.ExperienceYears).GreaterThanOrEqualTo(0);
        RuleFor(x => x.Data.CurrentAddressLine1).NotEmpty();
        RuleFor(x => x.Data.CurrentCity).NotEmpty();
        RuleFor(x => x.Data.CurrentState).NotEmpty();
        RuleFor(x => x.Data.CurrentPincode).NotEmpty();
        RuleFor(x => x.Data.EmergencyContactName).NotEmpty();
        RuleFor(x => x.Data.EmergencyContactPhone).NotEmpty();
    }
}
