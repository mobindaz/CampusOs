using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetTCApplications;

public record GetTCApplicationsQuery(TCSearchParams Params) : IRequest<Result<PaginatedList<TCApplicationDto>>>;
