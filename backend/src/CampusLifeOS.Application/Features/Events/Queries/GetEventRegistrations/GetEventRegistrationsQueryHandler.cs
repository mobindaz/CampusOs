using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEventRegistrations;

public class GetEventRegistrationsQueryHandler(IEventRegistrationRepository repository, IMapper mapper) : IRequestHandler<GetEventRegistrationsQuery, Result<IReadOnlyList<EventRegistrationDto>>>
{
    public async Task<Result<IReadOnlyList<EventRegistrationDto>>> Handle(GetEventRegistrationsQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetByEventIdAsync(request.EventId, cancellationToken);
        return Result<IReadOnlyList<EventRegistrationDto>>.Success(mapper.Map<IReadOnlyList<EventRegistrationDto>>(items));
    }
}
