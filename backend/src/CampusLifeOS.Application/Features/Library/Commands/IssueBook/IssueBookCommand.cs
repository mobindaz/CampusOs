using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.IssueBook;

public record IssueBookCommand(IssueBookDto Data) : IRequest<Result<BookIssueDto>>;
