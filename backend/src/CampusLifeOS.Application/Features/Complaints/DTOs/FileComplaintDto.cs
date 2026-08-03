using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Complaints.DTOs;

public record FileComplaintDto(
    string Title,
    string Description,
    ComplaintCategory Category,
    ComplaintPriority Priority,
    bool IsAnonymous,
    string? AttachmentUrl = null,
    Guid? TargetDepartmentId = null
);
