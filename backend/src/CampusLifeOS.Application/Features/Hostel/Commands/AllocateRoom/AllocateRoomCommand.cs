using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Commands.AllocateRoom;

public record AllocateRoomCommand(AllocateRoomDto Data) : IRequest<Result<RoomAllocationDto>>;
