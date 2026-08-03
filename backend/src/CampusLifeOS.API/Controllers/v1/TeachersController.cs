using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.API.Controllers.Base;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.Commands.AssignTeacherSubject;
using CampusLifeOS.Application.Features.Teachers.Commands.CreateTeacher;
using CampusLifeOS.Application.Features.Teachers.Commands.DeleteTeacher;
using CampusLifeOS.Application.Features.Teachers.Commands.DeleteTeacherDocument;
using CampusLifeOS.Application.Features.Teachers.Commands.RemoveTeacherSubject;
using CampusLifeOS.Application.Features.Teachers.Commands.UpdateTeacher;
using CampusLifeOS.Application.Features.Teachers.Commands.UpdateTeacherStatus;
using CampusLifeOS.Application.Features.Teachers.Commands.UploadTeacherDocument;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Application.Features.Teachers.Queries.ExportTeachers;
using CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherById;
using CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherDocuments;
using CampusLifeOS.Application.Features.Teachers.Queries.GetTeachers;
using CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherStats;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/teachers")]
[Authorize]
public class TeachersController : BaseApiController
{
    [HttpGet]
    public async Task<IActionResult> GetTeachers([FromQuery] GetTeachersQuery query)
    {
        var result = await Sender.Send(query);
        return HandleResult(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetTeacherById(Guid id)
    {
        var result = await Sender.Send(new GetTeacherByIdQuery(id));
        return HandleResult(result);
    }

    [HttpPost]
    [HasPermission("Teachers.Create")]
    public async Task<IActionResult> CreateTeacher([FromBody] CreateTeacherDto dto)
    {
        var result = await Sender.Send(new CreateTeacherCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetTeacherById), new { id = result.Value.Id }, ApiResponse<TeacherDetailDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("{id:guid}")]
    [HasPermission("Teachers.Update")]
    public async Task<IActionResult> UpdateTeacher(Guid id, [FromBody] UpdateTeacherDto dto)
    {
        var result = await Sender.Send(new UpdateTeacherCommand(id, dto));
        return HandleResult(result);
    }

    [HttpPatch("{id:guid}/status")]
    [HasPermission("Teachers.Update")]
    public async Task<IActionResult> UpdateTeacherStatus(Guid id, [FromBody] UpdateTeacherStatusDto dto)
    {
        var result = await Sender.Send(new UpdateTeacherStatusCommand(id, dto.Status));
        return HandleResult(result);
    }

    [HttpDelete("{id:guid}")]
    [HasPermission("Teachers.Delete")]
    public async Task<IActionResult> DeleteTeacher(Guid id)
    {
        var result = await Sender.Send(new DeleteTeacherCommand(id));
        return HandleResult(result);
    }

    [HttpGet("stats")]
    [HasPermission("Teachers.View")]
    public async Task<IActionResult> GetTeacherStats()
    {
        var result = await Sender.Send(new GetTeacherStatsQuery());
        return HandleResult(result);
    }

    [HttpGet("export")]
    [HasPermission("Teachers.Export")]
    public async Task<IActionResult> ExportTeachers([FromQuery] ExportTeachersQuery query)
    {
        var result = await Sender.Send(query);
        if (!result.IsSuccess)
        {
            return HandleResult(result);
        }

        var contentType = query.Format.Equals("excel", StringComparison.OrdinalIgnoreCase)
            ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            : "application/pdf";
        var fileExtension = query.Format.Equals("excel", StringComparison.OrdinalIgnoreCase) ? "xlsx" : "pdf";
        
        return File(result.Value, contentType, $"TeachersExport_{DateTime.UtcNow:yyyyMMdd}.{fileExtension}");
    }

    [HttpPost("{id:guid}/subjects")]
    [HasPermission("Teachers.Update")]
    public async Task<IActionResult> AssignSubject(Guid id, [FromBody] AssignTeacherSubjectCommand command)
    {
        if (id != command.TeacherId) return BadRequest();
        var result = await Sender.Send(command);
        return HandleResult(result);
    }

    [HttpDelete("{id:guid}/subjects/{subjectId:guid}")]
    [HasPermission("Teachers.Update")]
    public async Task<IActionResult> RemoveSubject(Guid id, Guid subjectId)
    {
        var result = await Sender.Send(new RemoveTeacherSubjectCommand(id, subjectId));
        return HandleResult(result);
    }

    [HttpPost("{id:guid}/documents")]
    [HasPermission("Teachers.Update")]
    public async Task<IActionResult> UploadDocument(Guid id, [FromBody] UploadTeacherDocumentCommand command)
    {
        if (id != command.TeacherId) return BadRequest();
        var result = await Sender.Send(command);
        return HandleResult(result);
    }

    [HttpDelete("{id:guid}/documents/{documentId:guid}")]
    [HasPermission("Teachers.Update")]
    public async Task<IActionResult> DeleteDocument(Guid id, Guid documentId)
    {
        var result = await Sender.Send(new DeleteTeacherDocumentCommand(documentId));
        return HandleResult(result);
    }

    [HttpGet("{id:guid}/documents")]
    public async Task<IActionResult> GetDocuments(Guid id)
    {
        var result = await Sender.Send(new GetTeacherDocumentsQuery(id));
        return HandleResult(result);
    }

    [HttpGet("{id:guid}/export-profile")]
    [HasPermission("Teachers.Export")]
    public async Task<IActionResult> ExportTeacherProfile(Guid id)
    {
        var query = new ExportTeachersQuery { Format = "pdf-profile", TeacherId = id };
        var result = await Sender.Send(query);
        
        if (!result.IsSuccess)
        {
            return HandleResult(result);
        }

        return File(result.Value, "application/pdf", $"TeacherProfile_{id}.pdf");
    }
}
