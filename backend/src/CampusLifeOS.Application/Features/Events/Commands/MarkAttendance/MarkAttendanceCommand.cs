using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Events.Commands.MarkAttendance;

public record MarkAttendanceCommand(Guid RegistrationId) : IRequest<Result>;
