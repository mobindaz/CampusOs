using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Events.Placement;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Commands.CreatePlacementDrive;

public class CreatePlacementDriveCommandHandler(IPlacementDriveRepository driveRepository, IUnitOfWork unitOfWork) : IRequestHandler<CreatePlacementDriveCommand, Result<PlacementDriveDto>>
{
    public async Task<Result<PlacementDriveDto>> Handle(CreatePlacementDriveCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;
        var drive = PlacementDrive.Create(data.CompanyId, data.CompanyName, data.Title, data.JobRole, data.CTC, data.WorkLocation, data.MinimumCGPA, data.EligibleDepartments, data.DriveDate, data.ApplicationDeadline, data.JobDescription);
        drive.AddDomainEvent(new PlacementDriveAnnouncedDomainEvent(drive.Id, drive.Title, drive.CompanyName, drive.CTC));
        
        await driveRepository.AddAsync(drive, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        var dto = new PlacementDriveDto(drive.Id, drive.CompanyId, drive.CompanyName, drive.Title, drive.JobRole, drive.CTC, drive.WorkLocation, drive.MinimumCGPA, drive.EligibleDepartments, drive.DriveDate, drive.ApplicationDeadline, drive.JobDescription, drive.Status, drive.Status.ToString(), 0, drive.CreatedAt);
        return Result<PlacementDriveDto>.Success(dto);
    }
}
