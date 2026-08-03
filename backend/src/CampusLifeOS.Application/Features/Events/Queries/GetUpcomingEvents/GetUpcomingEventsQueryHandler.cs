using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetUpcomingEvents;

public class GetUpcomingEventsQueryHandler(ICampusEventRepository repository, IMapper mapper) : IRequestHandler<GetUpcomingEventsQuery, Result<IReadOnlyList<CampusEventDto>>>
{
    public async Task<Result<IReadOnlyList<CampusEventDto>>> Handle(GetUpcomingEventsQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetUpcomingEventsAsync(request.Count, cancellationToken);
        return Result<IReadOnlyList<CampusEventDto>>.Success(mapper.Map<IReadOnlyList<CampusEventDto>>(items));
    }
}
