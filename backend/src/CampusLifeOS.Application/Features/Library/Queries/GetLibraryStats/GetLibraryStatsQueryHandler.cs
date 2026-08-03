using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.GetLibraryStats;

public class GetLibraryStatsQueryHandler : IRequestHandler<GetLibraryStatsQuery, Result<LibraryStatsDto>>
{
    private readonly IBookIssueRepository _bookIssueRepository;

    public GetLibraryStatsQueryHandler(IBookIssueRepository bookIssueRepository)
    {
        _bookIssueRepository = bookIssueRepository;
    }

    public async Task<Result<LibraryStatsDto>> Handle(GetLibraryStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await _bookIssueRepository.GetStatsAsync(cancellationToken);
        
        return Result<LibraryStatsDto>.Success(new LibraryStatsDto
        {
            TotalBooks = stats.TotalBooks,
            TotalCopies = stats.TotalCopies,
            AvailableCopies = stats.AvailableCopies,
            TotalIssued = stats.TotalIssued,
            TotalOverdue = stats.TotalOverdue,
            TotalFineCollected = stats.TotalFineCollected,
            CategoryBreakdown = stats.CategoryBreakdown
        });
    }
}
