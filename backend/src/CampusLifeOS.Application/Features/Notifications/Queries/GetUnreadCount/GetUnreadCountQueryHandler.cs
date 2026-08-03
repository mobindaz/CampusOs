using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Notifications.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Notifications.Queries.GetUnreadCount;

public class GetUnreadCountQueryHandler(INotificationRecipientRepository recipientRepository) : IRequestHandler<GetUnreadCountQuery, Result<UnreadCountDto>>
{
    public async Task<Result<UnreadCountDto>> Handle(GetUnreadCountQuery request, CancellationToken cancellationToken)
    {
        var count = await recipientRepository.GetUnreadCountByUserAsync(request.UserId, cancellationToken);
        return Result<UnreadCountDto>.Success(new UnreadCountDto(request.UserId, count));
    }
}
