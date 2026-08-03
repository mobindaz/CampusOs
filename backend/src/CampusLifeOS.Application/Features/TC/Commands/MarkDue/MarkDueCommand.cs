using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.MarkDue;

public record MarkDueCommand(MarkDueDto Data) : IRequest<Result<TCApplicationDto>>;
