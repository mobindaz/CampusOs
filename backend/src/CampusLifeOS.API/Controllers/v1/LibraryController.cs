using System;
using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.Commands.CreateBook;
using CampusLifeOS.Application.Features.Library.Commands.DeleteBook;
using CampusLifeOS.Application.Features.Library.Commands.IssueBook;
using CampusLifeOS.Application.Features.Library.Commands.PayFine;
using CampusLifeOS.Application.Features.Library.Commands.ReturnBook;
using CampusLifeOS.Application.Features.Library.Commands.UpdateBook;
using CampusLifeOS.Application.Features.Library.DTOs;
using CampusLifeOS.Application.Features.Library.Queries.ExportBooks;
using CampusLifeOS.Application.Features.Library.Queries.GetBookById;
using CampusLifeOS.Application.Features.Library.Queries.GetBookIssues;
using CampusLifeOS.Application.Features.Library.Queries.GetBooks;
using CampusLifeOS.Application.Features.Library.Queries.GetLibraryStats;
using CampusLifeOS.Domain.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/library")]
[Authorize]
public class LibraryController : BaseApiController
{
    [HttpGet("books")]
    public async Task<IActionResult> GetBooks([FromQuery] BookSearchParams searchParams)
    {
        return HandleResult(await Sender.Send(new GetBooksQuery(searchParams)));
    }

    [HttpGet("books/{id:guid}")]
    public async Task<IActionResult> GetBookById(Guid id)
    {
        return HandleResult(await Sender.Send(new GetBookByIdQuery(id)));
    }

    [HttpPost("books")]
    [HasPermission("Library.Create")]
    public async Task<IActionResult> CreateBook([FromBody] CreateBookDto dto)
    {
        var result = await Sender.Send(new CreateBookCommand(dto));
        if (result.IsSuccess)
        {
            return CreatedAtAction(nameof(GetBookById), new { id = result.Value.Id }, ApiResponse<BookDetailDto>.Ok(result.Value));
        }
        return HandleResult(result);
    }

    [HttpPut(""books/{id:guid}"")]
    [HasPermission(""Library.Update"")]
    public async Task<IActionResult> UpdateBook(Guid id, [FromBody] UpdateBookDto dto)
    {
        return HandleResult(await Sender.Send(new UpdateBookCommand(id, dto)));
    }

    [HttpDelete(""books/{id:guid}"")]
    [HasPermission(""Library.Delete"")]
    public async Task<IActionResult> DeleteBook(Guid id)
    {
        var result = await Sender.Send(new DeleteBookCommand(id));
        if (result.IsSuccess) return NoContent();
        return HandleResult(result);
    }

    [HttpPost(""issue"")]
    [HasPermission(""Library.Issue"")]
    public async Task<IActionResult> IssueBook([FromBody] IssueBookDto dto)
    {
        return HandleResult(await Sender.Send(new IssueBookCommand(dto)));
    }

    [HttpPost(""return"")]
    [HasPermission(""Library.Return"")]
    public async Task<IActionResult> ReturnBook([FromBody] ReturnBookDto dto)
    {
        return HandleResult(await Sender.Send(new ReturnBookCommand(dto)));
    }

    [HttpPost(""issues/{id:guid}/pay-fine"")]
    [HasPermission(""Library.Update"")]
    public async Task<IActionResult> PayFine(Guid id)
    {
        return HandleResult(await Sender.Send(new PayFineCommand(id)));
    }

    [HttpGet(""issues"")]
    [HasPermission(""Library.View"")]
    public async Task<IActionResult> GetBookIssues([FromQuery] BookIssueSearchParams searchParams)
    {
        return HandleResult(await Sender.Send(new GetBookIssuesQuery(searchParams)));
    }

    [HttpGet(""stats"")]
    [HasPermission(""Library.View"")]
    public async Task<IActionResult> GetLibraryStats()
    {
        return HandleResult(await Sender.Send(new GetLibraryStatsQuery()));
    }

    [HttpGet(""export"")]
    [HasPermission(""Library.Export"")]
    public async Task<IActionResult> ExportBooks([FromQuery] string format, [FromQuery] BookSearchParams searchParams)
    {
        var result = await Sender.Send(new ExportBooksQuery(format, searchParams));
        if (result.IsSuccess)
        {
            var contentType = format.ToLower() == ""excel"" ? ""application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"" : ""application/pdf"";
            return File(result.Value, contentType, $""books_export.{format}"");
        }
        return HandleResult(result);
    }
}
