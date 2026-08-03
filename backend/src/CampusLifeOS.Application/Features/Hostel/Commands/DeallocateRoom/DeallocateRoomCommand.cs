using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Hostel.Commands.DeallocateRoom;

public record DeallocateRoomCommand(Guid AllocationId) : IRequest<Result>;
