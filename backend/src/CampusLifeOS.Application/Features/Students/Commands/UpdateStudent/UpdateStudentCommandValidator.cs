using System;
using FluentValidation;

namespace CampusLifeOS.Application.Features.Students.Commands.UpdateStudent;

public class UpdateStudentCommandValidator : AbstractValidator<UpdateStudentCommand>
{
    public UpdateStudentCommandValidator()
    {
        RuleFor(v => v.Id).NotEmpty();

        When(v => v.Data.FirstName != null, () => RuleFor(v => v.Data.FirstName).NotEmpty().MaximumLength(100));
        When(v => v.Data.LastName != null, () => RuleFor(v => v.Data.LastName).NotEmpty().MaximumLength(100));
        When(v => v.Data.Email != null, () => RuleFor(v => v.Data.Email).NotEmpty().EmailAddress().MaximumLength(256));
        When(v => v.Data.PhoneNumber != null, () => RuleFor(v => v.Data.PhoneNumber).NotEmpty().Matches(@"^[6-9]\d{9}$"));
        When(v => v.Data.DateOfBirth.HasValue, () => 
        {
            RuleFor(v => v.Data.DateOfBirth!.Value)
                .Must(d => d <= DateOnly.FromDateTime(DateTime.Now.AddYears(-15)))
                .Must(d => d <= DateOnly.FromDateTime(DateTime.Now));
        });

        When(v => v.Data.Gender.HasValue, () => RuleFor(v => v.Data.Gender!.Value).IsInEnum());
        When(v => v.Data.BloodGroup.HasValue, () => RuleFor(v => v.Data.BloodGroup!.Value).IsInEnum());
        When(v => v.Data.Category.HasValue, () => RuleFor(v => v.Data.Category!.Value).IsInEnum());

        When(v => v.Data.ProgramName != null, () => RuleFor(v => v.Data.ProgramName).NotEmpty().MaximumLength(200));
        When(v => v.Data.AdmissionDate.HasValue, () => RuleFor(v => v.Data.AdmissionDate!.Value).Must(d => d <= DateOnly.FromDateTime(DateTime.Now)));
        When(v => v.Data.Semester.HasValue, () => RuleFor(v => v.Data.Semester!.Value).InclusiveBetween(1, 8));
        When(v => v.Data.AcademicYear != null, () => RuleFor(v => v.Data.AcademicYear).NotEmpty().Matches(@"^\d{4}-\d{2}$"));

        When(v => v.Data.CurrentPincode != null, () => RuleFor(v => v.Data.CurrentPincode).Length(6).Matches(@"^\d{6}$"));
        
        When(v => !string.IsNullOrEmpty(v.Data.AadhaarNumber), () => RuleFor(v => v.Data.AadhaarNumber).Length(12).Matches(@"^\d{12}$"));
        When(v => !string.IsNullOrEmpty(v.Data.PanNumber), () => RuleFor(v => v.Data.PanNumber).Length(10).Matches(@"^[A-Z]{5}[0-9]{4}[A-Z]{1}$"));
    }
}
