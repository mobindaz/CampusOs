using FluentValidation;

namespace CampusLifeOS.Application.Features.Exams.Commands.CreateExam;

public class CreateExamCommandValidator : AbstractValidator<CreateExamCommand>
{
    public CreateExamCommandValidator()
    {
        RuleFor(x => x.Data.Title)
            .NotEmpty().WithMessage("Title is required.");

        RuleFor(x => x.Data.DepartmentId)
            .NotEmpty().WithMessage("Department ID is required.");

        RuleFor(x => x.Data.CourseId)
            .NotEmpty().WithMessage("Course ID is required.");

        RuleFor(x => x.Data.CourseCode)
            .NotEmpty().WithMessage("Course Code is required.");

        RuleFor(x => x.Data.Venue)
            .NotEmpty().WithMessage("Venue is required.");

        RuleFor(x => x.Data.TotalMarks)
            .GreaterThan(0).WithMessage("Total marks must be greater than zero.");

        RuleFor(x => x.Data.PassingMarks)
            .GreaterThan(0).WithMessage("Passing marks must be greater than zero.")
            .LessThan(x => x.Data.TotalMarks).WithMessage("Passing marks must be less than total marks.");
    }
}
