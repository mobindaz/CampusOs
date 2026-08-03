using System.Linq;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetNotificationTemplates;

public class GetNotificationTemplatesQueryHandler(INotificationTemplateRepository templateRepository) : IRequestHandler<GetNotificationTemplatesQuery, Result<IReadOnlyList<NotificationTemplateDto>>>
{
    public async Task<Result<IReadOnlyList<NotificationTemplateDto>>> Handle(GetNotificationTemplatesQuery request, CancellationToken cancellationToken)
    {
        var items = await templateRepository.GetAllAsync(cancellationToken);

        var dtos = items.Select(t => new NotificationTemplateDto(
            t.Id, t.TemplateCode, t.TemplateName, t.Subject, t.Body,
            t.NotificationType, t.NotificationType.ToString(),
            t.Channel, t.Channel.ToString(), t.IsActive
        )).ToList();

        return Result<IReadOnlyList<NotificationTemplateDto>>.Success(dtos);
    }
}
