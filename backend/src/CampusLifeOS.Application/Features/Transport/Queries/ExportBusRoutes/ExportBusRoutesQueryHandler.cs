using System;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.ExportBusRoutes;

public class ExportBusRoutesQueryHandler : IRequestHandler<ExportBusRoutesQuery, Result<byte[]>>
{
    private readonly IBusRouteRepository _repository;

    public ExportBusRoutesQueryHandler(IBusRouteRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<byte[]>> Handle(ExportBusRoutesQuery request, CancellationToken cancellationToken)
    {
        var routes = await _repository.GetAllForExportAsync(request.Params, cancellationToken);
        
        // Mocking Excel/CSV export as we don't have closedxml available here.
        // Usually we would use ClosedXML for Excel and iText7/PdfSharp for PDF.
        var sb = new StringBuilder();
        sb.AppendLine("RouteNumber,RouteName,StartPoint,EndPoint,MonthlyFee,MorningPickUpTime,DriverName,AssignedVehicleNumber,TotalSeats,AvailableSeats");
        
        foreach (var r in routes)
        {
            sb.AppendLine($"{r.RouteNumber},{r.RouteName},{r.StartPoint},{r.EndPoint},{r.MonthlyFee},{r.MorningPickUpTime},{r.DriverName},{r.AssignedVehicleNumber},{r.TotalSeats},{r.AvailableSeats}");
        }
        
        var bytes = Encoding.UTF8.GetBytes(sb.ToString());
        return Result<byte[]>.Success(bytes);
    }
}
