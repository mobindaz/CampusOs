using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetTcApplicationById;

public record GetTcApplicationByIdQuery(Guid Id) : IRequest<Result<TcApplicationDto>>;
