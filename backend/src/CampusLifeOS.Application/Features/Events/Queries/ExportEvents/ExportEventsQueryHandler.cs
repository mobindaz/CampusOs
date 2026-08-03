using System;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Events.Queries.ExportEvents;

public class ExportEventsQueryHandler(ICampusEventRepository repository) : IRequestHandler<ExportEventsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportEventsQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetAllForExportAsync(request.Params, cancellationToken);
        
        var csv = new StringBuilder();
        csv.AppendLine("EventCode,Title,EventType,Status,Venue,StartDateTime,EndDateTime,MaxCapacity,CurrentRegistrations,OrganizerName,EntryFee");
        
        foreach (var item in items)
        {
            csv.AppendLine($"{item.EventCode},{Escape(item.Title)},{item.EventType},{item.Status},{Escape(item.Venue)},{item.StartDateTime:O},{item.EndDateTime:O},{item.MaxCapacity},{item.CurrentRegistrations},{Escape(item.OrganizerName)},{item.EntryFee}");
        }

        var bytes = Encoding.UTF8.GetBytes(csv.ToString());
        return Result<byte[]>.Success(bytes);
    }
    
    private string Escape(string val) => string.IsNullOrEmpty(val) ? "" : $"\"{val.Replace("\"", "\"\"")}\"";
}
