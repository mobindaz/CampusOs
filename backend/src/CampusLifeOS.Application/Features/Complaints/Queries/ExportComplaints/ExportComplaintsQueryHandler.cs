using System;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.ExportComplaints;

public class ExportComplaintsQueryHandler : IRequestHandler<ExportComplaintsQuery, Result<byte[]>>
{
    private readonly IComplaintRepository _complaintRepository;

    public ExportComplaintsQueryHandler(IComplaintRepository complaintRepository)
    {
        _complaintRepository = complaintRepository;
    }

    public async Task<Result<byte[]>> Handle(ExportComplaintsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new ComplaintSearchParams(
            request.SearchTerm,
            request.Category,
            request.Priority,
            request.Status,
            request.ComplainantId,
            request.AssignedToUserId,
            1, // Not used for export
            int.MaxValue // Get all
        );

        var complaints = await _complaintRepository.GetAllForExportAsync(searchParams, cancellationToken);
        
        var dtos = complaints.Select(c => new ComplaintExportDto(
            c.TicketNumber,
            c.Title,
            c.Category.ToString(),
            c.Priority.ToString(),
            c.Status.ToString(),
            c.ComplainantName,
            c.AssignedToName,
            c.CreatedAt,
            c.ResolvedAt
        )).ToList();

        byte[] result;
        if (request.Format.Equals("csv", StringComparison.OrdinalIgnoreCase) || 
            request.Format.Equals("excel", StringComparison.OrdinalIgnoreCase))
        {
            var sb = new StringBuilder();
            sb.AppendLine("TicketNumber,Title,Category,Priority,Status,ComplainantName,AssignedToName,CreatedAt,ResolvedAt");
            
            foreach (var dto in dtos)
            {
                var title = $"\"{dto.Title?.Replace("\"", "\"\"")}\"";
                var complainant = $"\"{dto.ComplainantName?.Replace("\"", "\"\"")}\"";
                var assignedTo = $"\"{dto.AssignedToName?.Replace("\"", "\"\"")}\"";
                
                sb.AppendLine($"{dto.TicketNumber},{title},{dto.Category},{dto.Priority},{dto.Status},{complainant},{assignedTo},{dto.CreatedAt},{dto.ResolvedAt}");
            }
            
            result = Encoding.UTF8.GetBytes(sb.ToString());
        }
        else
        {
            // Fallback for pdf or unhandled formats - just returning basic text
            var sb = new StringBuilder();
            sb.AppendLine("Complaints Export (PDF Generation Placeholder)");
            sb.AppendLine("--------------------------------------------");
            foreach (var dto in dtos)
            {
                sb.AppendLine($"{dto.TicketNumber} - {dto.Title} - {dto.Status}");
            }
            result = Encoding.UTF8.GetBytes(sb.ToString());
        }

        return Result<byte[]>.Success(result);
    }
}
