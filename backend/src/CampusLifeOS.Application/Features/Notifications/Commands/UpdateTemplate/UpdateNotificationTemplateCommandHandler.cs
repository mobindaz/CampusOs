using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Commands.UpdateTemplate;

public class UpdateNotificationTemplateCommandHandler(
    INotificationTemplateRepository templateRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<UpdateNotificationTemplateCommand, Result<NotificationTemplateDto>>
{
    public async Task<Result<NotificationTemplateDto>> Handle(UpdateNotificationTemplateCommand request, CancellationToken cancellationToken)
    {
        var template = await templateRepository.GetByIdAsync(request.Id, cancellationToken);
        if (template == null) return Result<NotificationTemplateDto>.Failure(new[] { "Template not found." });

        template.Update(
            request.Data.TemplateName,
            request.Data.Subject,
            request.Data.Body,
            request.Data.NotificationType,
            request.Data.Channel
        );

        await templateRepository.UpdateAsync(template, cancellationToken);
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
