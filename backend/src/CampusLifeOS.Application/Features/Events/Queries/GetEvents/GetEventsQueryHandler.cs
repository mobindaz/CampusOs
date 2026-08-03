using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEvents;

public class GetEventsQueryHandler(ICampusEventRepository repository, IMapper mapper) : IRequestHandler<GetEventsQuery, Result<PaginatedList<CampusEventDto>>>
{
    public async Task<Result<PaginatedList<CampusEventDto>>> Handle(GetEventsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await repository.GetAllAsync(request.Params, cancellationToken);
        var dtos = mapper.Map<IReadOnlyList<CampusEventDto>>(items);
        return Result<PaginatedList<CampusEventDto>>.Success(new PaginatedList<CampusEventDto>(dtos, totalCount, request.Params.PageNumber, request.Params.PageSize));
    }
}
