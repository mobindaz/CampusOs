using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Queries.ExportPlacementDrives;

public class ExportPlacementDrivesQueryHandler(IPlacementDriveRepository driveRepository) : IRequestHandler<ExportPlacementDrivesQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportPlacementDrivesQuery request, CancellationToken cancellationToken)
    {
        var drives = await driveRepository.GetAllForExportAsync(request.SearchParams, cancellationToken);
        
        var csv = new StringBuilder();
        csv.AppendLine("Title,CompanyName,JobRole,CTC,MinimumCGPA,EligibleDepartments,DriveDate,Status");
        foreach(var d in drives)
        {
            csv.AppendLine($"{d.Title},{d.CompanyName},{d.JobRole},{d.CTC},{d.MinimumCGPA},{d.EligibleDepartments},{d.DriveDate:yyyy-MM-dd},{d.Status}");
        }
        
        return Result<byte[]>.Success(Encoding.UTF8.GetBytes(csv.ToString()));
    }
}
