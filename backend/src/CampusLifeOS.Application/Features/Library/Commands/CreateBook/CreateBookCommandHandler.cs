using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Entities.Library;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.CreateBook;

public class CreateBookCommandHandler : IRequestHandler<CreateBookCommand, Result<BookDetailDto>>
{
    private readonly IBookRepository _bookRepository;
    private readonly IUnitOfWork _unitOfWork;

    public CreateBookCommandHandler(IBookRepository bookRepository, IUnitOfWork unitOfWork)
    {
        _bookRepository = bookRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BookDetailDto>> Handle(CreateBookCommand request, CancellationToken cancellationToken)
    {
        if (await _bookRepository.ExistsWithIsbnAsync(request.Data.ISBN, cancellationToken))
        {
            return Result<BookDetailDto>.Failure(""Book with this ISBN already exists."");
        }

        var book = Book.Create(
            request.Data.ISBN,
            request.Data.Title,
            request.Data.Author,
            request.Data.Publisher,
            request.Data.PublishYear,
            request.Data.Category,
            request.Data.TotalCopies,
            request.Data.RackLocation,
            request.Data.Price,
            request.Data.Edition,
            request.Data.CoverImageUrl
        );

        await _bookRepository.AddAsync(book, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<BookDetailDto>.Success(new BookDetailDto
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
            IsAvailable = book.IsAvailable,
            CreatedAt = book.CreatedAt,
            UpdatedAt = book.UpdatedAt
        });
    }
}
