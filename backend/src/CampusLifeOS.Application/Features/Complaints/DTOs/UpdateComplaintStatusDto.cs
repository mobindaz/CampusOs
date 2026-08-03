using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record UpdateComplaintStatusDto(
    Guid ComplaintId,
    ComplaintStatus Status,
    string? ResolutionSummary = null
);
