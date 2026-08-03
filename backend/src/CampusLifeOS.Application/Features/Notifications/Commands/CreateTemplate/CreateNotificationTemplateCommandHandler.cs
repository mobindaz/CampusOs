using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Entities.Notifications;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.CreateTemplate;

public class CreateNotificationTemplateCommandHandler(
    INotificationTemplateRepository templateRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<CreateNotificationTemplateCommand, Result<NotificationTemplateDto>>
{
    public async Task<Result<NotificationTemplateDto>> Handle(CreateNotificationTemplateCommand request, CancellationToken cancellationToken)
    {
        var existing = await templateRepository.GetByTemplateCodeAsync(request.Data.TemplateCode, cancellationToken);
        if (existing != null) return Result<NotificationTemplateDto>.Failure(new[] { "Template with this code already exists." });

        var template = NotificationTemplate.Create(
            request.Data.TemplateCode,
            request.Data.TemplateName,
            request.Data.Subject,
            request.Data.Body,
            request.Data.NotificationType,
            request.Data.Channel
        );

        await templateRepository.AddAsync(template, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new NotificationTemplateDto(
            template.Id,
            template.TemplateCode,
            template.TemplateName,
            template.Subject,
            template.Body,
            template.NotificationType,
            template.NotificationType.ToString(),
            template.Channel,
            template.Channel.ToString(),
            template.IsActive
        );

        return Result<NotificationTemplateDto>.Success(dto);
    }
}
