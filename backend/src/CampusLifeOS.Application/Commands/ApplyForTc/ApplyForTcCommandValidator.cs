using FluentValidation;

namespace CampusLifeOS.Application.Commands.ApplyForTc;

public class ApplyForTcCommandValidator : AbstractValidator<ApplyForTcCommand>
{
    public ApplyForTcCommandValidator()
    {
        RuleFor(v => v.Data.StudentId).NotEmpty();
        RuleFor(v => v.Data.StudentName).NotEmpty();
        RuleFor(v => v.Data.ReasonForLeaving).NotEmpty();
    }
}
