using System;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Events;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Commands.CreateEvent;

public class CreateEventCommandHandler(ICampusEventRepository repository, IMapper mapper) : IRequestHandler<CreateEventCommand, Result<CampusEventDto>>
{
    public async Task<Result<CampusEventDto>> Handle(CreateEventCommand request, CancellationToken cancellationToken)
    {
        var e = CampusEvent.Create(
            request.Data.Title,
            request.Data.Description,
            request.Data.EventType,
            request.Data.Venue,
            request.Data.IsOnline,
            request.Data.StartDateTime,
            request.Data.EndDateTime,
            request.Data.MaxCapacity,
            request.Data.OrganizerName,
            request.Data.OrganizerEmail,
            request.Data.DepartmentId,
            request.Data.DepartmentName,
            request.Data.EntryFee
        );

        e.Update(e.Title, e.Description, e.EventType, e.Venue, e.IsOnline, request.Data.OnlineMeetingUrl, e.StartDateTime, e.EndDateTime, e.MaxCapacity, e.OrganizerName, e.OrganizerEmail, request.Data.OrganizerPhone, request.Data.CoverImageUrl, e.EntryFee, request.Data.Tags, e.DepartmentId, e.DepartmentName);

        var nextCode = await repository.GetNextEventCodeAsync(DateTime.UtcNow.Year, cancellationToken);
        e.SetEventCode(nextCode);

        await repository.AddAsync(e, cancellationToken);
        return Result<CampusEventDto>.Success(mapper.Map<CampusEventDto>(e));
    }
}
