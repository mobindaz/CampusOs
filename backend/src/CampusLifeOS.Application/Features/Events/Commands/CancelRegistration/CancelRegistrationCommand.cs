using System;
using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Events.Commands.CancelRegistration;

public record CancelRegistrationCommand(Guid RegistrationId, string? Reason = null) : IRequest<Result>;
