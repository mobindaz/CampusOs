using System;
using FluentValidation;

namespace CampusLifeOS.Application.Features.Attendance.Commands.BulkMarkAttendance;

public class BulkMarkAttendanceCommandValidator : AbstractValidator<BulkMarkAttendanceCommand>
{
    public BulkMarkAttendanceCommandValidator()
    {
        RuleFor(x => x.Data.DepartmentId).NotEmpty().WithMessage("DepartmentId is required.");
        RuleFor(x => x.Data.CourseId).NotEmpty().WithMessage("CourseId is required.");
        
        RuleFor(x => x.Data.Date)
            .NotEmpty().WithMessage("Date is required.")
            .Must(d => d <= DateOnly.FromDateTime(DateTime.Today)).WithMessage("Date cannot be in the future.");
            
        RuleFor(x => x.Data.Students).NotEmpty().WithMessage("Students list cannot be empty.");
        
        RuleForEach(x => x.Data.Students).ChildRules(student => 
        {
            student.RuleFor(s => s.StudentId).NotEmpty().WithMessage("StudentId is required.");
            student.RuleFor(s => s.Status).IsInEnum().WithMessage("Invalid Attendance Status.");
        });
    }
}
