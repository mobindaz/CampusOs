using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.AllocateRoom;

public class AllocateRoomCommandHandler(IRoomAllocationRepository allocationRepository, IHostelRoomRepository roomRepository, IHostelBlockRepository blockRepository, IUnitOfWork unitOfWork) : IRequestHandler<AllocateRoomCommand, Result<RoomAllocationDto>>
{
    public async Task<Result<RoomAllocationDto>> Handle(AllocateRoomCommand request, CancellationToken cancellationToken)
    {
        var allocNo = await allocationRepository.GetNextAllocationNumberAsync(DateTime.UtcNow.Year, cancellationToken);
        var room = await roomRepository.GetByIdAsync(request.Data.HostelRoomId, cancellationToken);
        var block = await blockRepository.GetByIdAsync(request.Data.HostelBlockId, cancellationToken);
        
        if(room == null || block == null) return Result<RoomAllocationDto>.Failure(new[] { "Room or block not found" });
        
        var allocation = RoomAllocation.Create(allocNo, request.Data.StudentId, request.Data.StudentEnrollmentNumber, request.Data.StudentName, request.Data.StudentEmail, request.Data.StudentDepartment, request.Data.HostelBlockId, request.Data.BlockName, request.Data.HostelRoomId, request.Data.RoomNumber, request.Data.BedNumber, request.Data.AllocatedFrom, request.Data.AllocatedTo, request.Data.MonthlyRent, request.Data.FeePaid);
        
        room.IncrementOccupied();
        block.IncrementOccupiedBeds();
        
        await allocationRepository.AddAsync(allocation, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        return Result<RoomAllocationDto>.Success(new RoomAllocationDto(allocation.Id, allocation.AllocationNumber, allocation.StudentId, allocation.StudentEnrollmentNumber, allocation.StudentName, allocation.StudentEmail, allocation.StudentDepartment, allocation.HostelBlockId, allocation.BlockName, allocation.HostelRoomId, allocation.RoomNumber, allocation.BedNumber, allocation.AllocatedFrom, allocation.AllocatedTo, allocation.MonthlyRent, allocation.FeePaid, allocation.Status, allocation.Status.ToString(), allocation.CreatedAt));
    }
}
