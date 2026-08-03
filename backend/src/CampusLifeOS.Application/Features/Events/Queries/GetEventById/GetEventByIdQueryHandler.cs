using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEventById;

public class GetEventByIdQueryHandler(ICampusEventRepository repository, IMapper mapper) : IRequestHandler<GetEventByIdQuery, Result<CampusEventDto>>
{
    public async Task<Result<CampusEventDto>> Handle(GetEventByIdQuery request, CancellationToken cancellationToken)
    {
        var e = await repository.GetByIdAsync(request.Id, cancellationToken, includeRegistrations: true);
        if (e == null) return Result<CampusEventDto>.Failure("Event not found.");
        return Result<CampusEventDto>.Success(mapper.Map<CampusEventDto>(e));
    }
}
