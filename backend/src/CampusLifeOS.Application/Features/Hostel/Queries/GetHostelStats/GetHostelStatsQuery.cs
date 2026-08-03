using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelStats;

public record GetHostelStatsQuery() : IRequest<Result<HostelStatsDto>>;
