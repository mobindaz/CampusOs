using System;
using CampusLifeOS.Application.Features.Students.DTOs;
using FluentValidation;

namespace CampusLifeOS.Application.Features.Students.Commands.CreateStudent;

public class CreateStudentCommandValidator : AbstractValidator<CreateStudentCommand>
{
    public CreateStudentCommandValidator()
    {
        RuleFor(v => v.Data.FirstName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(v => v.Data.LastName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(v => v.Data.Email)
            .NotEmpty()
            .EmailAddress()
            .MaximumLength(256);

        RuleFor(v => v.Data.PhoneNumber)
            .NotEmpty()
            .Matches(@"^[6-9]\d{9}$")
            .WithMessage("Invalid Indian mobile number format.");

        RuleFor(v => v.Data.DateOfBirth)
            .NotEmpty()
            .Must(BeAtLeast15YearsAgo)
            .WithMessage("Student must be at least 15 years old.")
            .Must(NotBeInFuture)
            .WithMessage("Date of birth cannot be in the future.");

        RuleFor(v => v.Data.Gender).IsInEnum();
        RuleFor(v => v.Data.BloodGroup).IsInEnum();
        RuleFor(v => v.Data.Category).IsInEnum();

        RuleFor(v => v.Data.DepartmentId).NotEmpty();
        
        RuleFor(v => v.Data.ProgramName)
            .NotEmpty()
            .MaximumLength(200);

        RuleFor(v => v.Data.AdmissionDate)
            .NotEmpty()
            .Must(NotBeInFuture)
            .WithMessage("Admission date cannot be in the future.");

        RuleFor(v => v.Data.Semester).InclusiveBetween(1, 8);

        RuleFor(v => v.Data.AcademicYear)
            .NotEmpty()
            .Matches(@"^\d{4}-\d{2}$")
            .WithMessage("Academic year must be in the format 'YYYY-YY' (e.g., '2024-25').");

        RuleFor(v => v.Data.CurrentAddressLine1).NotEmpty();
        RuleFor(v => v.Data.CurrentCity).NotEmpty();
        RuleFor(v => v.Data.CurrentState).NotEmpty();
        RuleFor(v => v.Data.CurrentCountry).NotEmpty();

        RuleFor(v => v.Data.CurrentPincode)
            .NotEmpty()
            .Length(6)
            .Matches(@"^\d{6}$")
            .WithMessage("Pincode must be exactly 6 digits.");

        RuleFor(v => v.Data.FatherName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(v => v.Data.MotherName)
            .NotEmpty()
            .MaximumLength(100);

        When(v => !string.IsNullOrEmpty(v.Data.AadhaarNumber), () =>
        {
            RuleFor(v => v.Data.AadhaarNumber)
                .Length(12)
                .Matches(@"^\d{12}$")
                .WithMessage("Aadhaar number must be exactly 12 digits.");
        });

        When(v => !string.IsNullOrEmpty(v.Data.PanNumber), () =>
        {
            RuleFor(v => v.Data.PanNumber)
                .Length(10)
                .Matches(@"^[A-Z]{5}[0-9]{4}[A-Z]{1}$")
                .WithMessage("Invalid PAN format.");
        });
    }

    private bool BeAtLeast15YearsAgo(DateOnly dateOfBirth)
    {
        return dateOfBirth <= DateOnly.FromDateTime(DateTime.Now.AddYears(-15));
    }

    private bool NotBeInFuture(DateOnly date)
    {
        return date <= DateOnly.FromDateTime(DateTime.Now);
    }
}
