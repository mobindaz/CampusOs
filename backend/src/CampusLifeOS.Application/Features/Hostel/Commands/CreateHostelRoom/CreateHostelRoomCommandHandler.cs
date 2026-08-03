using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelRoom;

public class CreateHostelRoomCommandHandler(IHostelRoomRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<CreateHostelRoomCommand, Result<HostelRoomDto>>
{
    public async Task<Result<HostelRoomDto>> Handle(CreateHostelRoomCommand request, CancellationToken cancellationToken)
    {
        var room = HostelRoom.Create(
            request.Data.HostelBlockId, request.Data.BlockName, request.Data.RoomNumber,
            request.Data.Floor, request.Data.RoomType, request.Data.Capacity,
            request.Data.MonthlyRent, request.Data.HasAC, request.Data.HasAttachedBathroom);
        
        await repository.AddAsync(room, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        return Result<HostelRoomDto>.Success(new HostelRoomDto(
            room.Id, room.HostelBlockId, room.BlockName, room.RoomNumber, room.Floor,
            room.RoomType, room.RoomType.ToString(), room.Capacity, room.OccupiedCount,
            room.MonthlyRent, room.Status, room.Status.ToString(), room.HasAC, room.HasAttachedBathroom));
    }
}
