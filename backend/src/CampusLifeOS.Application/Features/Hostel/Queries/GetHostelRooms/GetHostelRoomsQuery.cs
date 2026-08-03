using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelRooms;

public record GetHostelRoomsQuery(HostelRoomSearchParams Params) : IRequest<Result<PaginatedList<HostelRoomDto>>>;
