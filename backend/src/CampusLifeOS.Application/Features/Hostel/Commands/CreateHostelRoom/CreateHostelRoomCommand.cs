using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelRoom;

public record CreateHostelRoomCommand(CreateHostelRoomDto Data) : IRequest<Result<HostelRoomDto>>;
