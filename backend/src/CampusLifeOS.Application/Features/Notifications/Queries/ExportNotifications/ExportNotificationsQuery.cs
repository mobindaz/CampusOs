using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.ExportNotifications;

public record ExportNotificationsQuery(string Format, NotificationSearchParams Params) : IRequest<Result<byte[]>>;
