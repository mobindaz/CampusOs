using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetComplaints;

public record GetComplaintsQuery : IRequest<Result<PaginatedList<ComplaintListItemDto>>>
{
    public string? SearchTerm { get; init; }
    public ComplaintCategory? Category { get; init; }
    public ComplaintPriority? Priority { get; init; }
    public ComplaintStatus? Status { get; init; }
    public Guid? ComplainantId { get; init; }
    public Guid? AssignedToUserId { get; init; }
    public int PageNumber { get; init; } = 1;
    public int PageSize { get; init; } = 20;
    public string SortBy { get; init; } = "CreatedAt";
    public bool SortDescending { get; init; } = true;
}
