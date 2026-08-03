using CampusLifeOS.Domain.Enumerations;
using System;

namespace CampusLifeOS.Application.Features.Placement.DTOs;

public record UpdateApplicationStatusDto(Guid ApplicationId, ApplicationStatus Status, decimal? SelectedCTC = null, string? Remarks = null);
