using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Events.Library;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.ReturnBook;

public class ReturnBookCommandHandler : IRequestHandler<ReturnBookCommand, Result<BookIssueDto>>
{
    private readonly IBookRepository _bookRepository;
    private readonly IBookIssueRepository _bookIssueRepository;
    private readonly IUnitOfWork _unitOfWork;

    public ReturnBookCommandHandler(IBookRepository bookRepository, IBookIssueRepository bookIssueRepository, IUnitOfWork unitOfWork)
    {
        _bookRepository = bookRepository;
        _bookIssueRepository = bookIssueRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BookIssueDto>> Handle(ReturnBookCommand request, CancellationToken cancellationToken)
    {
        var issue = await _bookIssueRepository.GetByIdAsync(request.Data.BookIssueId, cancellationToken);
        if (issue == null)
            return Result<BookIssueDto>.Failure(""Book issue not found."");

        var book = await _bookRepository.GetByIdAsync(issue.BookId, cancellationToken);
        if (book == null)
            return Result<BookIssueDto>.Failure(""Book not found."");

        var returnDate = request.Data.ReturnDate ?? DateTime.UtcNow;
        var fineAmount = issue.ReturnBook(returnDate, request.Data.FinePerDayOverdue);
        book.ReturnCopy();

        issue.AddDomainEvent(new BookReturnedDomainEvent(issue.Id, book.Id, issue.BorrowerId, fineAmount));

        await _bookIssueRepository.UpdateAsync(issue, cancellationToken);
        await _bookRepository.UpdateAsync(book, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<BookIssueDto>.Success(new BookIssueDto
        {
            Id = issue.Id,
            BookId = issue.BookId,
            BookTitle = issue.BookTitle,
            ISBN = issue.ISBN,
            BorrowerId = issue.BorrowerId,
            BorrowerName = issue.BorrowerName,
            BorrowerEmail = issue.BorrowerEmail,
            BorrowerType = issue.BorrowerType,
            IssueDate = issue.IssueDate,
            DueDate = issue.DueDate,
            ReturnDate = issue.ReturnDate,
            Status = issue.Status,
            FineAmount = issue.FineAmount,
            IsFinePaid = issue.IsFinePaid,
            IsOverdue = issue.IsOverdue(DateTime.UtcNow),
            Remarks = issue.Remarks
        });
    }
}
