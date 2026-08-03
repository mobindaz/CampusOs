using System;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record AssignComplaintDto(
    Guid ComplaintId,
    Guid AssignedToUserId,
    string AssignedToName
);
