using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.ClearStage;

public record ClearStageCommand(ClearStageDto Data) : IRequest<Result<TCApplicationDto>>;
