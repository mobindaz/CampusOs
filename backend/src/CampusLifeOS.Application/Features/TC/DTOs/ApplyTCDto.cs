using System;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record ApplyTCDto(
    Guid StudentId,
    string ReasonForLeaving
);
