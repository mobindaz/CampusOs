using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetPendingApprovals;

public record GetPendingApprovalsQuery(TcStepType StepType) : IRequest<Result<IReadOnlyList<TcApplicationDto>>>;
