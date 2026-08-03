using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.ExportBooks;

public record ExportBooksQuery(string Format, BookSearchParams SearchParams) : IRequest<Result<byte[]>>;
