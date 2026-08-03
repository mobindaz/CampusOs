using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Features.Attendance.Commands.BulkMarkAttendance;
using CampusLifeOS.Application.Features.Attendance.Commands.DeleteAttendanceRecord;
using CampusLifeOS.Application.Features.Attendance.Commands.MarkAttendance;
using CampusLifeOS.Application.Features.Attendance.Commands.UpdateAttendanceRecord;
using CampusLifeOS.Application.Features.Attendance.Queries.ExportAttendance;
using CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceRecords;
using CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceShortageList;
using CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceStats;
using CampusLifeOS.Application.Features.Attendance.Queries.GetStudentAttendanceSummary;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/attendance")]
[Authorize]
public class AttendanceController : BaseApiController
{
    [HttpPost("mark")]
    [HasPermission("Attendance.Mark")]
    public async Task<IActionResult> MarkAttendance([FromBody] MarkAttendanceCommand command, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(command, cancellationToken));
    }

    [HttpPost("bulk-mark")]
    [HasPermission("Attendance.Mark")]
    public async Task<IActionResult> BulkMarkAttendance([FromBody] BulkMarkAttendanceCommand command, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(command, cancellationToken));
    }

    [HttpGet]
    [HasPermission("Attendance.View")]
    public async Task<IActionResult> GetAttendanceRecords([FromQuery] GetAttendanceRecordsQuery query, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(query, cancellationToken));
    }

    [HttpGet("student/{studentId:guid}/summary")]
    public async Task<IActionResult> GetStudentAttendanceSummary(Guid studentId, [FromQuery] Guid? courseId, CancellationToken cancellationToken)
    {
        var query = new GetStudentAttendanceSummaryQuery(studentId, courseId);
        return HandleResult(await Sender.Send(query, cancellationToken));
    }

    [HttpGet("shortage")]
    [HasPermission("Attendance.View")]
    public async Task<IActionResult> GetAttendanceShortageList([FromQuery] GetAttendanceShortageListQuery query, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(query, cancellationToken));
    }

    [HttpGet("stats")]
    [HasPermission("Attendance.View")]
    public async Task<IActionResult> GetAttendanceStats([FromQuery] GetAttendanceStatsQuery query, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(query, cancellationToken));
    }

    [HttpPut("{id:guid}")]
    [HasPermission("Attendance.Update")]
    public async Task<IActionResult> UpdateAttendanceRecord(Guid id, [FromBody] UpdateAttendanceRecordCommand command, CancellationToken cancellationToken)
    {
        if (id != command.Id)
        {
            return BadRequest("Id in route does not match Id in body.");
        }
        
        return HandleResult(await Sender.Send(command, cancellationToken));
    }

    [HttpDelete("{id:guid}")]
    [HasPermission("Attendance.Delete")]
    public async Task<IActionResult> DeleteAttendanceRecord(Guid id, CancellationToken cancellationToken)
    {
        var command = new DeleteAttendanceRecordCommand(id);
        return HandleResult(await Sender.Send(command, cancellationToken));
    }

    [HttpGet("export")]
    [HasPermission("Attendance.Export")]
    public async Task<IActionResult> ExportAttendance([FromQuery] ExportAttendanceQuery query, CancellationToken cancellationToken)
    {
        var result = await Sender.Send(query, cancellationToken);
        
        if (result.IsSuccess)
        {
            var isPdf = query.Format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"AttendanceExport_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            
            return File(result.Value, contentType, fileName);
        }

        return HandleResult(result);
    }
}
