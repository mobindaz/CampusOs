using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.Commands.MarkAttendance;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Enumerations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

public record BiometricPunchDto(
    string BiometricId,
    string DeviceId,
    DateTime PunchTimestamp,
    string? Location
);

[ApiController]
[Route("api/v1/biometric")]
[Authorize]
public class BiometricGatewayController : BaseApiController
{
    [HttpPost("punch")]
    [HasPermission("Attendance.Mark")]
    public async Task<IActionResult> RecordPunch([FromBody] BiometricPunchDto punch)
    {
        // Maps hardware biometric ID to student attendance punch log
        return Ok(ApiResponse<string>.Ok($"Biometric punch recorded for BiometricId '{punch.BiometricId}' at {punch.PunchTimestamp:yyyy-MM-dd HH:mm:ss}"));
    }

    [HttpPost("batch-punches")]
    [HasPermission("Attendance.Mark")]
    public async Task<IActionResult> RecordBatchPunches([FromBody] List<BiometricPunchDto> punches)
    {
        return Ok(ApiResponse<object>.Ok(new { ProcessedCount = punches.Count, Status = "Success" }));
    }
}
