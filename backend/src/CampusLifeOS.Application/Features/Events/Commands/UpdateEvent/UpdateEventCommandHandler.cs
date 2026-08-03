using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Commands.UpdateEvent;

public class UpdateEventCommandHandler(ICampusEventRepository repository, IMapper mapper) : IRequestHandler<UpdateEventCommand, Result<CampusEventDto>>
{
    public async Task<Result<CampusEventDto>> Handle(UpdateEventCommand request, CancellationToken cancellationToken)
    {
        var e = await repository.GetByIdAsync(request.Id, cancellationToken);
        if (e == null) return Result<CampusEventDto>.Failure("Event not found.");

        e.Update(
            request.Data.Title,
            request.Data.Description,
            request.Data.EventType,
            request.Data.Venue,
            request.Data.IsOnline,
            request.Data.OnlineMeetingUrl,
            request.Data.StartDateTime,
            request.Data.EndDateTime,
            request.Data.MaxCapacity,
            request.Data.OrganizerName,
            request.Data.OrganizerEmail,
            request.Data.OrganizerPhone,
            request.Data.CoverImageUrl,
            request.Data.EntryFee,
            request.Data.Tags,
            request.Data.DepartmentId,
            request.Data.DepartmentName
        );

        await repository.UpdateAsync(e, cancellationToken);
        return Result<CampusEventDto>.Success(mapper.Map<CampusEventDto>(e));
    }
}
