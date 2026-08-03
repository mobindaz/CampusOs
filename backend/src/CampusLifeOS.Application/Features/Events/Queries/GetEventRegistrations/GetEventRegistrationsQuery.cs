using System;
using System.Collections.Generic;
using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Queries.GetEventRegistrations;

public record GetEventRegistrationsQuery(Guid EventId) : IRequest<Result<IReadOnlyList<EventRegistrationDto>>>;
