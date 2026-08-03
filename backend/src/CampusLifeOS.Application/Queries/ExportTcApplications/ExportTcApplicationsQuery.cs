using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Queries.ExportTcApplications;

public record ExportTcApplicationsQuery(string Format, TcApplicationSearchParams Params) : IRequest<Result<byte[]>>;
