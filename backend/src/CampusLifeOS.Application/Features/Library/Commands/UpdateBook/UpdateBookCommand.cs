using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.UpdateBook;

public record UpdateBookCommand(Guid Id, UpdateBookDto Data) : IRequest<Result<BookDetailDto>>;
