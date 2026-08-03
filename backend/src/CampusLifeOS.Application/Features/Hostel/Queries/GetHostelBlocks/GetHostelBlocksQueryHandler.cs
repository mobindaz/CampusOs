using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelBlocks;

public class GetHostelBlocksQueryHandler(IHostelBlockRepository repository) : IRequestHandler<GetHostelBlocksQuery, Result<IReadOnlyList<HostelBlockDto>>>
{
    public async Task<Result<IReadOnlyList<HostelBlockDto>>> Handle(GetHostelBlocksQuery request, CancellationToken cancellationToken)
    {
        var blocks = await repository.GetAllAsync(cancellationToken);
        var dtos = blocks.Select(b => new HostelBlockDto(b.Id, b.BlockName, b.BlockCode, b.HostelType, b.HostelType.ToString(), b.WardenName, b.WardenPhone, b.WardenEmail, b.TotalFloors, b.TotalRooms, b.TotalCapacity, b.OccupiedBeds, b.Address)).ToList();
        return Result<IReadOnlyList<HostelBlockDto>>.Success(dtos);
    }
}
