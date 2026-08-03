using System;
using FluentValidation;

namespace CampusLifeOS.Application.Features.Attendance.Commands.MarkAttendance;

public class MarkAttendanceCommandValidator : AbstractValidator<MarkAttendanceCommand>
{
    public MarkAttendanceCommandValidator()
    {
        RuleFor(x => x.Data.StudentId).NotEmpty().WithMessage("StudentId is required.");
        RuleFor(x => x.Data.DepartmentId).NotEmpty().WithMessage("DepartmentId is required.");
        RuleFor(x => x.Data.CourseId).NotEmpty().WithMessage("CourseId is required.");
        
        RuleFor(x => x.Data.Date)
            .NotEmpty().WithMessage("Date is required.")
            .Must(d => d <= DateOnly.FromDateTime(DateTime.Today)).WithMessage("Date cannot be in the future.");

        RuleFor(x => x.Data.Status).IsInEnum().WithMessage("Invalid Attendance Status.");
        RuleFor(x => x.Data.Type).IsInEnum().WithMessage("Invalid Attendance Type.");
    }
}
