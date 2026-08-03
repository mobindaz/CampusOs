using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record ComplaintListItemDto(
    Guid Id,
    string TicketNumber,
    string Title,
    ComplaintCategory Category,
    string CategoryLabel,
    ComplaintPriority Priority,
    string PriorityLabel,
    ComplaintStatus Status,
    string StatusLabel,
    string ComplainantName,
    string ComplainantRole,
    string? AssignedToName,
    bool IsAnonymous,
    DateTime CreatedAt
);
