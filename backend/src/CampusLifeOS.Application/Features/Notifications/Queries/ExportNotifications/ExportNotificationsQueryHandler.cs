using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.ExportNotifications;

public class ExportNotificationsQueryHandler(INotificationRepository notificationRepository) : IRequestHandler<ExportNotificationsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportNotificationsQuery request, CancellationToken cancellationToken)
    {
        var items = await notificationRepository.GetAllForExportAsync(request.Params, cancellationToken);

        // Dummy implementation for export to avoid external dependencies
        byte[] bytes = Array.Empty<byte>();

        return Result<byte[]>.Success(bytes);
    }
}
