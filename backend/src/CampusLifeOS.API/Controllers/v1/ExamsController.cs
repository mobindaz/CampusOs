using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Features.Exams.Commands.BulkEnterMarks;
using CampusLifeOS.Application.Features.Exams.Commands.CreateExam;
using CampusLifeOS.Application.Features.Exams.Commands.DeleteExam;
using CampusLifeOS.Application.Features.Exams.Commands.EnterMarks;
using CampusLifeOS.Application.Features.Exams.Commands.PublishResults;
using CampusLifeOS.Application.Features.Exams.Commands.UpdateExam;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Application.Features.Exams.Queries.ExportExams;
using CampusLifeOS.Application.Features.Exams.Queries.GetExamById;
using CampusLifeOS.Application.Features.Exams.Queries.GetExamResults;
using CampusLifeOS.Application.Features.Exams.Queries.GetExams;
using CampusLifeOS.Application.Features.Exams.Queries.GetExamStats;
using CampusLifeOS.Application.Features.Exams.Queries.GetStudentReportCard;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/exams")]
[Authorize]
public class ExamsController : BaseApiController
{
    [HttpGet]
    public async Task<IActionResult> GetExams([FromQuery] GetExamsQuery query, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(query, cancellationToken));
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetExamById(Guid id, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(new GetExamByIdQuery(id), cancellationToken));
    }

    [HttpPost]
    [HasPermission("Exams.Create")]
    public async Task<IActionResult> CreateExam([FromBody] CreateExamDto dto, CancellationToken cancellationToken)
    {
        var result = await Sender.Send(new CreateExamCommand(dto), cancellationToken);
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetExamById), new { id = result.Value.Id }, ApiResponse<ExamDetailDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("{id:guid}")]
    [HasPermission("Exams.Update")]
    public async Task<IActionResult> UpdateExam(Guid id, [FromBody] UpdateExamDto dto, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(new UpdateExamCommand(id, dto), cancellationToken));
    }

    [HttpDelete("{id:guid}")]
    [HasPermission("Exams.Delete")]
    public async Task<IActionResult> DeleteExam(Guid id, CancellationToken cancellationToken)
    {
        var result = await Sender.Send(new DeleteExamCommand(id), cancellationToken);
        if (result.IsSuccess)
        {
            return NoContent();
        }
        return HandleResult(result);
    }

    [HttpPost("{id:guid}/publish")]
    [HasPermission("Exams.Publish")]
    public async Task<IActionResult> PublishResults(Guid id, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(new PublishResultsCommand(id), cancellationToken));
    }

    [HttpPost("{id:guid}/marks")]
    [HasPermission("Exams.EnterMarks")]
    public async Task<IActionResult> EnterMarks(Guid id, [FromBody] EnterMarksDto dto, CancellationToken cancellationToken)
    {
        if (id != dto.ExamId) return BadRequest("Exam ID mismatch");
        return HandleResult(await Sender.Send(new EnterMarksCommand(dto), cancellationToken));
    }

    [HttpPost("{id:guid}/bulk-marks")]
    [HasPermission("Exams.EnterMarks")]
    public async Task<IActionResult> BulkEnterMarks(Guid id, [FromBody] BulkEnterMarksDto dto, CancellationToken cancellationToken)
    {
        if (id != dto.ExamId) return BadRequest("Exam ID mismatch");
        return HandleResult(await Sender.Send(new BulkEnterMarksCommand(dto), cancellationToken));
    }

    [HttpGet("{id:guid}/results")]
    [HasPermission("Exams.View")]
    public async Task<IActionResult> GetExamResults(Guid id, [FromQuery] GetExamResultsQuery query, CancellationToken cancellationToken)
    {
        var queryWithId = query with { ExamId = id };
        return HandleResult(await Sender.Send(queryWithId, cancellationToken));
    }

    [HttpGet("student/{studentId:guid}/report-card")]
    public async Task<IActionResult> GetStudentReportCard(Guid studentId, [FromQuery] string? academicYear, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(new GetStudentReportCardQuery(studentId, academicYear), cancellationToken));
    }

    [HttpGet("stats")]
    [HasPermission("Exams.View")]
    public async Task<IActionResult> GetExamStats([FromQuery] GetExamStatsQuery query, CancellationToken cancellationToken)
    {
        return HandleResult(await Sender.Send(query, cancellationToken));
    }

    [HttpGet("export")]
    [HasPermission("Exams.Export")]
    public async Task<IActionResult> ExportExams([FromQuery] ExportExamsQuery query, CancellationToken cancellationToken)
    {
        var result = await Sender.Send(query, cancellationToken);
        if (result.IsSuccess)
        {
            var contentType = query.Format.ToLower() == "pdf" ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"Exams_{DateTime.UtcNow:yyyyMMddHHmmss}.{(query.Format.ToLower() == "pdf" ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
