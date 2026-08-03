using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetComplaintStats;

public class GetComplaintStatsQueryHandler : IRequestHandler<GetComplaintStatsQuery, Result<ComplaintStatsDto>>
{
    private readonly IComplaintRepository _complaintRepository;

    public GetComplaintStatsQueryHandler(IComplaintRepository complaintRepository)
    {
        _complaintRepository = complaintRepository;
    }

    public async Task<Result<ComplaintStatsDto>> Handle(GetComplaintStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await _complaintRepository.GetStatsAsync(cancellationToken);

        var dto = new ComplaintStatsDto(
            stats.TotalComplaints,
            stats.OpenCount,
            stats.InProgressCount,
            stats.ResolvedCount,
            stats.RejectedCount,
            stats.AvgResolutionTimeHours,
            stats.CategoryBreakdown,
            stats.PriorityBreakdown
        );

        return Result<ComplaintStatsDto>.Success(dto);
    }
}
