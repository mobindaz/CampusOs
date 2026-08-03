using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementDriveById;

public class GetPlacementDriveByIdQueryHandler(IPlacementDriveRepository driveRepository) : IRequestHandler<GetPlacementDriveByIdQuery, Result<PlacementDriveDto>>
{
    public async Task<Result<PlacementDriveDto>> Handle(GetPlacementDriveByIdQuery request, CancellationToken cancellationToken)
    {
        var drive = await driveRepository.GetByIdAsync(request.Id, cancellationToken, true);
        if (drive == null) return Result<PlacementDriveDto>.Failure("Drive not found");
        
        var dto = new PlacementDriveDto(drive.Id, drive.CompanyId, drive.CompanyName, drive.Title, drive.JobRole, drive.CTC, drive.WorkLocation, drive.MinimumCGPA, drive.EligibleDepartments, drive.DriveDate, drive.ApplicationDeadline, drive.JobDescription, drive.Status, drive.Status.ToString(), drive.Applications.Count, drive.CreatedAt);
        return Result<PlacementDriveDto>.Success(dto);
    }
}
