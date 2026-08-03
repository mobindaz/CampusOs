using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetRoomAllocations;

public record GetRoomAllocationsQuery(RoomAllocationSearchParams Params) : IRequest<Result<PaginatedList<RoomAllocationDto>>>;
