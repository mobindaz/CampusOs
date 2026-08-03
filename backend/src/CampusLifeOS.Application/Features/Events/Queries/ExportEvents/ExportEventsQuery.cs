using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Events.Queries.ExportEvents;

public record ExportEventsQuery(string Format, EventSearchParams Params) : IRequest<Result<byte[]>>;
