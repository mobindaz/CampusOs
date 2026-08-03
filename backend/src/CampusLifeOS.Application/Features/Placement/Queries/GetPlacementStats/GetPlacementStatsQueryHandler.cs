using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementStats;

public class GetPlacementStatsQueryHandler(IStudentPlacementApplicationRepository appRepository) : IRequestHandler<GetPlacementStatsQuery, Result<PlacementStatsDto>>
{
    public async Task<Result<PlacementStatsDto>> Handle(GetPlacementStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await appRepository.GetStatsAsync(cancellationToken);
        var dto = new PlacementStatsDto(stats.TotalDrives, stats.TotalApplications, stats.TotalPlacedStudents, stats.HighestPackageLPA, stats.AveragePackageLPA, stats.CompanyCount, stats.DepartmentPlacementRates);
        return Result<PlacementStatsDto>.Success(dto);
    }
}
