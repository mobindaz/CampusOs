using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Placement;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Commands.UpdateApplicationStatus;

public class UpdateApplicationStatusCommandHandler(IStudentPlacementApplicationRepository appRepository, IUnitOfWork unitOfWork) : IRequestHandler<UpdateApplicationStatusCommand, Result<PlacementApplicationDto>>
{
    public async Task<Result<PlacementApplicationDto>> Handle(UpdateApplicationStatusCommand request, CancellationToken cancellationToken)
    {
        var app = await appRepository.GetByIdAsync(request.Data.ApplicationId, cancellationToken);
        if (app == null) return Result<PlacementApplicationDto>.Failure("Application not found.");
        
        app.UpdateStatus(request.Data.Status, request.Data.SelectedCTC, request.Data.Remarks);
        
        if (app.Status == ApplicationStatus.Selected)
        {
            app.AddDomainEvent(new StudentSelectedInDriveDomainEvent(app.Id, app.StudentId, app.CompanyName, app.SelectedCTC ?? 0m));
        }
        
        await appRepository.UpdateAsync(app, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        var dto = new PlacementApplicationDto(app.Id, app.PlacementDriveId, app.DriveTitle, app.CompanyName, app.StudentId, app.StudentEnrollmentNumber, app.StudentName, app.StudentEmail, app.StudentDepartment, app.StudentCGPA, app.ResumeUrl, app.ApplicationDate, app.Status, app.Status.ToString(), app.SelectedCTC, app.Remarks);
        return Result<PlacementApplicationDto>.Success(dto);
    }
}
