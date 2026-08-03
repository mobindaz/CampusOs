using FluentValidation;

namespace CampusLifeOS.Application.Features.Events.Commands.RegisterForEvent;

public class RegisterForEventCommandValidator : AbstractValidator<RegisterForEventCommand>
{
    public RegisterForEventCommandValidator()
    {
        RuleFor(x => x.Data.EventId).NotEmpty();
        RuleFor(x => x.Data.StudentId).NotEmpty();
        RuleFor(x => x.Data.StudentName).NotEmpty();
        RuleFor(x => x.Data.StudentEmail).NotEmpty().EmailAddress();
        RuleFor(x => x.Data.StudentEnrollmentNumber).NotEmpty();
    }
}
