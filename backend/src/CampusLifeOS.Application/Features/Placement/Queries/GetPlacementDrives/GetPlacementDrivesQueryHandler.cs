using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementDrives;

public class GetPlacementDrivesQueryHandler(IPlacementDriveRepository driveRepository) : IRequestHandler<GetPlacementDrivesQuery, Result<PaginatedList<PlacementDriveDto>>>
{
    public async Task<Result<PaginatedList<PlacementDriveDto>>> Handle(GetPlacementDrivesQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await driveRepository.GetAllAsync(request.SearchParams, cancellationToken);
        var dtos = items.Select(d => new PlacementDriveDto(d.Id, d.CompanyId, d.CompanyName, d.Title, d.JobRole, d.CTC, d.WorkLocation, d.MinimumCGPA, d.EligibleDepartments, d.DriveDate, d.ApplicationDeadline, d.JobDescription, d.Status, d.Status.ToString(), d.Applications.Count, d.CreatedAt)).ToList();
        var paginated = new PaginatedList<PlacementDriveDto>(dtos, totalCount, request.SearchParams.PageNumber, request.SearchParams.PageSize);
        return Result<PaginatedList<PlacementDriveDto>>.Success(paginated);
    }
}
