using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.GetBookIssues;

public record GetBookIssuesQuery(BookIssueSearchParams SearchParams) : IRequest<Result<PaginatedList<BookIssueDto>>>;
