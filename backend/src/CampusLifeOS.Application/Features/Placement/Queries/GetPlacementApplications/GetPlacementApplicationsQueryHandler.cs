using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetPlacementApplications;

public class GetPlacementApplicationsQueryHandler(IStudentPlacementApplicationRepository appRepository) : IRequestHandler<GetPlacementApplicationsQuery, Result<PaginatedList<PlacementApplicationDto>>>
{
    public async Task<Result<PaginatedList<PlacementApplicationDto>>> Handle(GetPlacementApplicationsQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await appRepository.GetAllAsync(request.SearchParams, cancellationToken);
        var dtos = items.Select(app => new PlacementApplicationDto(app.Id, app.PlacementDriveId, app.DriveTitle, app.CompanyName, app.StudentId, app.StudentEnrollmentNumber, app.StudentName, app.StudentEmail, app.StudentDepartment, app.StudentCGPA, app.ResumeUrl, app.ApplicationDate, app.Status, app.Status.ToString(), app.SelectedCTC, app.Remarks)).ToList();
        var paginated = new PaginatedList<PlacementApplicationDto>(dtos, totalCount, request.SearchParams.PageNumber, request.SearchParams.PageSize);
        return Result<PaginatedList<PlacementApplicationDto>>.Success(paginated);
    }
}
