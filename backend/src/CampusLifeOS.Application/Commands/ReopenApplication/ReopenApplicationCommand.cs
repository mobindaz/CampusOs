using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.ReopenApplication;

public record ReopenApplicationCommand(Guid ApplicationId, string? Reason) : IRequest<Result<TcApplicationDto>>;
