using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelRooms;

public class GetHostelRoomsQueryHandler(IHostelRoomRepository repository) : IRequestHandler<GetHostelRoomsQuery, Result<PaginatedList<HostelRoomDto>>>
{
    public async Task<Result<PaginatedList<HostelRoomDto>>> Handle(GetHostelRoomsQuery request, CancellationToken cancellationToken)
    {
        var (items, count) = await repository.GetAllAsync(request.Params, cancellationToken);
        var dtos = items.Select(r => new HostelRoomDto(r.Id, r.HostelBlockId, r.BlockName, r.RoomNumber, r.Floor, r.RoomType, r.RoomType.ToString(), r.Capacity, r.OccupiedCount, r.MonthlyRent, r.Status, r.Status.ToString(), r.HasAC, r.HasAttachedBathroom)).ToList();
        return Result<PaginatedList<HostelRoomDto>>.Success(new PaginatedList<HostelRoomDto>(dtos, count, request.Params.PageNumber, request.Params.PageSize));
    }
}
