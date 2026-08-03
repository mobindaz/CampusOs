using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.CreateBook;

public record CreateBookCommand(CreateBookDto Data) : IRequest<Result<BookDetailDto>>;
