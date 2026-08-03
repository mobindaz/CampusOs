using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.ExportTCs;

public record ExportTCsQuery(string Format, TCSearchParams Params) : IRequest<Result<byte[]>>;
