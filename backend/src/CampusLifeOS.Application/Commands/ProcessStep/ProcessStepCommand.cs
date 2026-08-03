using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.ProcessStep;

public record ProcessStepCommand(Guid ApplicationId, ProcessStepDto Data) : IRequest<Result<TcApplicationDto>>;
