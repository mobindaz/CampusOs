using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.GetBooks;

public class GetBooksQueryHandler : IRequestHandler<GetBooksQuery, Result<PaginatedList<BookListItemDto>>>
{
    private readonly IBookRepository _bookRepository;

    public GetBooksQueryHandler(IBookRepository bookRepository)
    {
        _bookRepository = bookRepository;
    }

    public async Task<Result<PaginatedList<BookListItemDto>>> Handle(GetBooksQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await _bookRepository.GetAllAsync(request.SearchParams, cancellationToken);

        var dtos = items.Select(book => new BookListItemDto
        {
            Id = book.Id,
            ISBN = book.ISBN,
            Title = book.Title,
            Author = book.Author,
            Publisher = book.Publisher,
            Edition = book.Edition,
            PublishYear = book.PublishYear,
            Category = book.Category,
            TotalCopies = book.TotalCopies,
            AvailableCopies = book.AvailableCopies,
            RackLocation = book.RackLocation,
            CoverImageUrl = book.CoverImageUrl,
            Price = book.Price,
            Status = book.Status,
            IsAvailable = book.IsAvailable
        }).ToList();

        var paginatedList = new PaginatedList<BookListItemDto>(dtos, totalCount, request.SearchParams.PageNumber, request.SearchParams.PageSize);
        return Result<PaginatedList<BookListItemDto>>.Success(paginatedList);
    }
}
