using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Entities.Library;
using CampusLifeOS.Domain.Events.Library;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.IssueBook;

public class IssueBookCommandHandler : IRequestHandler<IssueBookCommand, Result<BookIssueDto>>
{
    private readonly IBookRepository _bookRepository;
    private readonly IBookIssueRepository _bookIssueRepository;
    private readonly IUnitOfWork _unitOfWork;

    public IssueBookCommandHandler(IBookRepository bookRepository, IBookIssueRepository bookIssueRepository, IUnitOfWork unitOfWork)
    {
        _bookRepository = bookRepository;
        _bookIssueRepository = bookIssueRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BookIssueDto>> Handle(IssueBookCommand request, CancellationToken cancellationToken)
    {
        var book = await _bookRepository.GetByIdAsync(request.Data.BookId, cancellationToken);
        if (book == null || !book.IsAvailable)
            return Result<BookIssueDto>.Failure(""Book not found or not available."");

        book.IssueCopy();
        
        var dueDate = DateTime.UtcNow.AddDays(request.Data.DueDays);
        var issue = BookIssue.Create(
            book.Id,
            book.Title,
            book.ISBN,
            request.Data.BorrowerId,
            request.Data.BorrowerName,
            request.Data.BorrowerEmail,
            request.Data.BorrowerType,
            dueDate,
            request.Data.Remarks
        );

        issue.AddDomainEvent(new BookIssuedDomainEvent(issue.Id, book.Id, request.Data.BorrowerId, dueDate));

        await _bookIssueRepository.AddAsync(issue, cancellationToken);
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
