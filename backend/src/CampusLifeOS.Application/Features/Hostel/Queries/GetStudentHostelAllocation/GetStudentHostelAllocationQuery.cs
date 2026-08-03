using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetStudentHostelAllocation;

public record GetStudentHostelAllocationQuery(Guid StudentId) : IRequest<Result<RoomAllocationDto>>;
