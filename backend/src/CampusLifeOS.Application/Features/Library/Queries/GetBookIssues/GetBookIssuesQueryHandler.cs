using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.GetBookIssues;

public class GetBookIssuesQueryHandler : IRequestHandler<GetBookIssuesQuery, Result<PaginatedList<BookIssueDto>>>
{
    private readonly IBookIssueRepository _bookIssueRepository;

    public GetBookIssuesQueryHandler(IBookIssueRepository bookIssueRepository)
    {
        _bookIssueRepository = bookIssueRepository;
    }

    public async Task<Result<PaginatedList<BookIssueDto>>> Handle(GetBookIssuesQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await _bookIssueRepository.GetAllAsync(request.SearchParams, cancellationToken);
        var now = DateTime.UtcNow;

        var dtos = items.Select(issue => new BookIssueDto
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
            IsOverdue = issue.IsOverdue(now),
            Remarks = issue.Remarks
        }).ToList();

        var paginatedList = new PaginatedList<BookIssueDto>(dtos, totalCount, request.SearchParams.PageNumber, request.SearchParams.PageSize);
        return Result<PaginatedList<BookIssueDto>>.Success(paginatedList);
    }
}
