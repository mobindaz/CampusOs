using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.ReturnBook;

public record ReturnBookCommand(ReturnBookDto Data) : IRequest<Result<BookIssueDto>>;
