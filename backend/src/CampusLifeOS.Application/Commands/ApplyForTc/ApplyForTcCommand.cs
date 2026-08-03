using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.ApplyForTc;

public record ApplyForTcCommand(ApplyForTcDto Data) : IRequest<Result<TcApplicationDto>>;
