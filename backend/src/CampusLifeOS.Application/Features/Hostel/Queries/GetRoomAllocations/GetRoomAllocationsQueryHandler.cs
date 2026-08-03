using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetRoomAllocations;

public class GetRoomAllocationsQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<GetRoomAllocationsQuery, Result<PaginatedList<RoomAllocationDto>>>
{
    public async Task<Result<PaginatedList<RoomAllocationDto>>> Handle(GetRoomAllocationsQuery request, CancellationToken cancellationToken)
    {
        var (items, count) = await repository.GetAllAsync(request.Params, cancellationToken);
        var dtos = items.Select(a => new RoomAllocationDto(a.Id, a.AllocationNumber, a.StudentId, a.StudentEnrollmentNumber, a.StudentName, a.StudentEmail, a.StudentDepartment, a.HostelBlockId, a.BlockName, a.HostelRoomId, a.RoomNumber, a.BedNumber, a.AllocatedFrom, a.AllocatedTo, a.MonthlyRent, a.FeePaid, a.Status, a.Status.ToString(), a.CreatedAt)).ToList();
        return Result<PaginatedList<RoomAllocationDto>>.Success(new PaginatedList<RoomAllocationDto>(dtos, count, request.Params.PageNumber, request.Params.PageSize));
    }
}
