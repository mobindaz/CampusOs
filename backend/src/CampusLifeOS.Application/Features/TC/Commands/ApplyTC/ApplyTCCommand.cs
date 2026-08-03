using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.ApplyTC;

public record ApplyTCCommand(ApplyTCDto Data) : IRequest<Result<TCApplicationDto>>;
