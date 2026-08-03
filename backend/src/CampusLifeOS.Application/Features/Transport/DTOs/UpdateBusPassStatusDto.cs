using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Transport.DTOs;

public record UpdateBusPassStatusDto(
    Guid PassId,
    PassStatus Status);
