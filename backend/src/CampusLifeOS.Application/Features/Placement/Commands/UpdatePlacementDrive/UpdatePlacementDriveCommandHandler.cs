using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Commands.UpdatePlacementDrive;

public class UpdatePlacementDriveCommandHandler(IPlacementDriveRepository driveRepository, IUnitOfWork unitOfWork) : IRequestHandler<UpdatePlacementDriveCommand, Result<PlacementDriveDto>>
{
    public async Task<Result<PlacementDriveDto>> Handle(UpdatePlacementDriveCommand request, CancellationToken cancellationToken)
    {
        var drive = await driveRepository.GetByIdAsync(request.Id, cancellationToken);
        if (drive == null) return Result<PlacementDriveDto>.Failure("Drive not found.");
        
        var data = request.Data;
        drive.Update(data.Title, data.JobRole, data.CTC, data.WorkLocation, data.MinimumCGPA, data.EligibleDepartments, data.DriveDate, data.ApplicationDeadline, data.JobDescription);
        drive.UpdateStatus(data.Status);
        
        await driveRepository.UpdateAsync(drive, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        var dto = new PlacementDriveDto(drive.Id, drive.CompanyId, drive.CompanyName, drive.Title, drive.JobRole, drive.CTC, drive.WorkLocation, drive.MinimumCGPA, drive.EligibleDepartments, drive.DriveDate, drive.ApplicationDeadline, drive.JobDescription, drive.Status, drive.Status.ToString(), drive.Applications.Count, drive.CreatedAt);
        return Result<PlacementDriveDto>.Success(dto);
    }
}
