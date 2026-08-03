using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetComplaintStats;

public record GetComplaintStatsQuery : IRequest<Result<ComplaintStatsDto>>;
