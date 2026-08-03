using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.GetBooks;

public record GetBooksQuery(BookSearchParams SearchParams) : IRequest<Result<PaginatedList<BookListItemDto>>>;
