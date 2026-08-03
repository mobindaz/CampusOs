using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetTcApplications;

public record GetTcApplicationsQuery(TcApplicationSearchParams Params) : IRequest<Result<PaginatedList<TcApplicationDto>>>;
