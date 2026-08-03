using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.Commands.CreateCourseProgram;
using CampusLifeOS.Application.Features.Departments.Commands.CreateDepartment;
using CampusLifeOS.Application.Features.Departments.Commands.DeleteDepartment;
using CampusLifeOS.Application.Features.Departments.Commands.UpdateCourseProgram;
using CampusLifeOS.Application.Features.Departments.Commands.UpdateDepartment;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Application.Features.Departments.Queries.ExportDepartments;
using CampusLifeOS.Application.Features.Departments.Queries.GetCoursePrograms;
using CampusLifeOS.Application.Features.Departments.Queries.GetDepartmentById;
using CampusLifeOS.Application.Features.Departments.Queries.GetDepartments;
using CampusLifeOS.Application.Features.Departments.Queries.GetDepartmentStats;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/departments")]
[Authorize]
public class DepartmentsController : BaseApiController
{
    [HttpGet]
    public async Task<IActionResult> GetDepartments([FromQuery] DepartmentSearchParams parameters)
    {
        var result = await Sender.Send(new GetDepartmentsQuery(parameters));
        return HandleResult(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetDepartmentById(Guid id)
    {
        var result = await Sender.Send(new GetDepartmentByIdQuery(id));
        return HandleResult(result);
    }

    [HttpPost]
    [HasPermission("Departments.Create")]
    public async Task<IActionResult> CreateDepartment([FromBody] CreateDepartmentDto request)
    {
        var result = await Sender.Send(new CreateDepartmentCommand(request));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetDepartmentById), new { id = result.Value.Id }, ApiResponse<DepartmentDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("{id:guid}")]
    [HasPermission("Departments.Update")]
    public async Task<IActionResult> UpdateDepartment(Guid id, [FromBody] UpdateDepartmentDto request)
    {
        var result = await Sender.Send(new UpdateDepartmentCommand(id, request));
        return HandleResult(result);
    }

    [HttpDelete("{id:guid}")]
    [HasPermission("Departments.Delete")]
    public async Task<IActionResult> DeleteDepartment(Guid id)
    {
        var result = await Sender.Send(new DeleteDepartmentCommand(id));
        if (result.IsSuccess)
        {
            return NoContent();
        }
        return HandleResult(result);
    }

    [HttpGet("programs")]
    public async Task<IActionResult> GetCoursePrograms([FromQuery] ProgramSearchParams parameters)
    {
        var result = await Sender.Send(new GetCourseProgramsQuery(parameters));
        return HandleResult(result);
    }

    [HttpPost("programs")]
    [HasPermission("Departments.ManagePrograms")]
    public async Task<IActionResult> CreateCourseProgram([FromBody] CreateProgramDto request)
    {
        var result = await Sender.Send(new CreateCourseProgramCommand(request));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetCoursePrograms), new { }, ApiResponse<CourseProgramDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut("programs/{id:guid}")]
    [HasPermission("Departments.ManagePrograms")]
    public async Task<IActionResult> UpdateCourseProgram(Guid id, [FromBody] UpdateProgramDto request)
    {
        var result = await Sender.Send(new UpdateCourseProgramCommand(id, request));
        return HandleResult(result);
    }

    [HttpGet("stats")]
    [HasPermission("Departments.View")]
    public async Task<IActionResult> GetDepartmentStats()
    {
        var result = await Sender.Send(new GetDepartmentStatsQuery());
        return HandleResult(result);
    }

    [HttpGet("export")]
    [HasPermission("Departments.Export")]
    public async Task<IActionResult> ExportDepartments([FromQuery] string format, [FromQuery] DepartmentSearchParams parameters)
    {
        var result = await Sender.Send(new ExportDepartmentsQuery(format, parameters));
        if (result.IsSuccess)
        {
            var isPdf = format.Equals("pdf", StringComparison.OrdinalIgnoreCase);
            var contentType = isPdf ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
            var fileName = $"Departments_{DateTime.UtcNow:yyyyMMddHHmmss}.{(isPdf ? "pdf" : "xlsx")}";
            return File(result.Value, contentType, fileName);
        }
        return HandleResult(result);
    }
}
