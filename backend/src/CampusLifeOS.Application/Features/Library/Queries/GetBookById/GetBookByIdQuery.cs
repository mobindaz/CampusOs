using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.GetBookById;

public record GetBookByIdQuery(Guid Id) : IRequest<Result<BookDetailDto>>;
