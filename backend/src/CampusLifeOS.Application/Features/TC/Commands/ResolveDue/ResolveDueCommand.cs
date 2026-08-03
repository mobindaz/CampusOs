using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.ResolveDue;

public record ResolveDueCommand(ResolveDueDto Data) : IRequest<Result<TCApplicationDto>>;
