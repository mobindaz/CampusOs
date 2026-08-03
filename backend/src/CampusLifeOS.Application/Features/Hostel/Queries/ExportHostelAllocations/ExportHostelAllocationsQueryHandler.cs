using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using System.Text;

namespace CampusLifeOS.Application.Features.Hostel.Queries.ExportHostelAllocations;

public class ExportHostelAllocationsQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<ExportHostelAllocationsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportHostelAllocationsQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetAllForExportAsync(request.Params, cancellationToken);
        var csv = new StringBuilder();
        csv.AppendLine("AllocationNumber,StudentName,RoomNumber,Status");
        foreach(var item in items) csv.AppendLine($"{item.AllocationNumber},{item.StudentName},{item.RoomNumber},{item.Status}");
        return Result<byte[]>.Success(Encoding.UTF8.GetBytes(csv.ToString()));
    }
}
