using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelBlock;

public record CreateHostelBlockCommand(CreateHostelBlockDto Data) : IRequest<Result<HostelBlockDto>>;
