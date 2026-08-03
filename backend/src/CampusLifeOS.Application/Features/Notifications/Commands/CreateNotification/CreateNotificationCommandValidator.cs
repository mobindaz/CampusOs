using FluentValidation;

namespace CampusLifeOS.Application.Features.Notifications.Commands.CreateNotification;

public class CreateNotificationCommandValidator : AbstractValidator<CreateNotificationCommand>
{
    public CreateNotificationCommandValidator()
    {
        RuleFor(x => x.Data.Title)
            .NotEmpty()
            .MinimumLength(3)
            .MaximumLength(200);

        RuleFor(x => x.Data.Message)
            .NotEmpty();

        RuleFor(x => x.Data.NotificationType)
            .IsInEnum();

        RuleFor(x => x.Data.Priority)
            .IsInEnum();

        RuleFor(x => x.Data.Channel)
            .IsInEnum();

        RuleFor(x => x.Data.TargetType)
            .IsInEnum();
    }
}
