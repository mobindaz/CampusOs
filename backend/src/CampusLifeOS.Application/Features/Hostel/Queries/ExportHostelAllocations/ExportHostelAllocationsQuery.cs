using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Hostel.Queries.ExportHostelAllocations;

public record ExportHostelAllocationsQuery(string Format, RoomAllocationSearchParams Params) : IRequest<Result<byte[]>>;
