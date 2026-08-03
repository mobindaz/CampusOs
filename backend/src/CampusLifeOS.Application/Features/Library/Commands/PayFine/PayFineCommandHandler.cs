using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.PayFine;

public class PayFineCommandHandler : IRequestHandler<PayFineCommand, Result<BookIssueDto>>
{
    private readonly IBookIssueRepository _bookIssueRepository;
    private readonly IUnitOfWork _unitOfWork;

    public PayFineCommandHandler(IBookIssueRepository bookIssueRepository, IUnitOfWork unitOfWork)
    {
        _bookIssueRepository = bookIssueRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result<BookIssueDto>> Handle(PayFineCommand request, CancellationToken cancellationToken)
    {
        var issue = await _bookIssueRepository.GetByIdAsync(request.BookIssueId, cancellationToken);
        if (issue == null)
            return Result<BookIssueDto>.Failure(""Book issue not found."");

        issue.PayFine();

        await _bookIssueRepository.UpdateAsync(issue, cancellationToken);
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
