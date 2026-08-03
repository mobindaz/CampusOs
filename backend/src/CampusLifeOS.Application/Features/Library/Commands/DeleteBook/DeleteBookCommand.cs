using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.DeleteBook;

public record DeleteBookCommand(Guid Id) : IRequest<Result>;
