using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeStats;

public record GetFeeStatsQuery : IRequest<Result<FeeStatsDto>>;
