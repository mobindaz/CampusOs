using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Transport.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Transport.Queries.GetStudentBusPass;

public record GetStudentBusPassQuery(Guid StudentId) : IRequest<Result<BusPassDto>>;
