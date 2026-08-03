using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Commands.IssueBusPass;

public record IssueBusPassCommand(IssueBusPassDto Data) : IRequest<Result<BusPassDto>>;
