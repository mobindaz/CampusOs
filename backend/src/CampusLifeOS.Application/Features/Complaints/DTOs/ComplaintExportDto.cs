using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record ComplaintExportDto(
    string TicketNumber,
    string Title,
    string Category,
    string Priority,
    string Status,
    string ComplainantName,
    string? AssignedToName,
    DateTime CreatedAt,
    DateTime? ResolvedAt
);
