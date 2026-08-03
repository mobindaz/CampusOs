using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.DeallocateRoom;

public class DeallocateRoomCommandHandler(IRoomAllocationRepository allocationRepository, IHostelRoomRepository roomRepository, IHostelBlockRepository blockRepository, IUnitOfWork unitOfWork) : IRequestHandler<DeallocateRoomCommand, Result>
{
    public async Task<Result> Handle(DeallocateRoomCommand request, CancellationToken cancellationToken)
    {
        var alloc = await allocationRepository.GetByIdAsync(request.AllocationId, cancellationToken);
        if(alloc == null) return Result.Failure(new[] { "Allocation not found" });
        
        alloc.Vacate();
        var room = await roomRepository.GetByIdAsync(alloc.HostelRoomId, cancellationToken);
        var block = await blockRepository.GetByIdAsync(alloc.HostelBlockId, cancellationToken);
        
        room?.DecrementOccupied();
        block?.DecrementOccupiedBeds();
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
