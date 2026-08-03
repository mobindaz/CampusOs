using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Commands.CancelApplication;

public record CancelApplicationCommand(Guid ApplicationId, string? Reason) : IRequest<Result>;
