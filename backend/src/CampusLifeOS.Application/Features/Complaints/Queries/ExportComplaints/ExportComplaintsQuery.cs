using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.ExportComplaints;

public record ExportComplaintsQuery : IRequest<Result<byte[]>>
{
    public string Format { get; init; } = "excel";
    public string? SearchTerm { get; init; }
    public ComplaintCategory? Category { get; init; }
    public ComplaintPriority? Priority { get; init; }
    public ComplaintStatus? Status { get; init; }
    public Guid? ComplainantId { get; init; }
    public Guid? AssignedToUserId { get; init; }
}
