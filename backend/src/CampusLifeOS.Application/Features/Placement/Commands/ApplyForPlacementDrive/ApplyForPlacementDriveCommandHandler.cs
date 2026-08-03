using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Commands.ApplyForPlacementDrive;

public class ApplyForPlacementDriveCommandHandler(IPlacementDriveRepository driveRepository, IStudentPlacementApplicationRepository appRepository, IUnitOfWork unitOfWork) : IRequestHandler<ApplyForPlacementDriveCommand, Result<PlacementApplicationDto>>
{
    public async Task<Result<PlacementApplicationDto>> Handle(ApplyForPlacementDriveCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;
        var drive = await driveRepository.GetByIdAsync(data.PlacementDriveId, cancellationToken);
        if (drive == null) return Result<PlacementApplicationDto>.Failure("Placement drive not found.");
        
        if (drive.IsDeadlinePassed(DateTime.UtcNow)) return Result<PlacementApplicationDto>.Failure("Application deadline has passed.");
        if (data.StudentCGPA < drive.MinimumCGPA) return Result<PlacementApplicationDto>.Failure("CGPA does not meet minimum requirements.");
        
        var existingApp = await appRepository.GetByStudentAndDriveAsync(data.StudentId, data.PlacementDriveId, cancellationToken);
        if (existingApp != null) return Result<PlacementApplicationDto>.Failure("Already applied to this drive.");
        
        var app = StudentPlacementApplication.Create(data.PlacementDriveId, drive.Title, drive.CompanyName, data.StudentId, data.StudentEnrollmentNumber, data.StudentName, data.StudentEmail, data.StudentDepartment, data.StudentCGPA, data.ResumeUrl);
        await appRepository.AddAsync(app, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        var dto = new PlacementApplicationDto(app.Id, app.PlacementDriveId, app.DriveTitle, app.CompanyName, app.StudentId, app.StudentEnrollmentNumber, app.StudentName, app.StudentEmail, app.StudentDepartment, app.StudentCGPA, app.ResumeUrl, app.ApplicationDate, app.Status, app.Status.ToString(), app.SelectedCTC, app.Remarks);
        return Result<PlacementApplicationDto>.Success(dto);
    }
}
