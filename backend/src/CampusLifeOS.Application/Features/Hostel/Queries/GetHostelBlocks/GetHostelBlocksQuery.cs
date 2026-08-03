using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelBlocks;

public record GetHostelBlocksQuery() : IRequest<Result<IReadOnlyList<HostelBlockDto>>>;
