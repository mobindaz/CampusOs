using System;
using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetMyTcApplications;

public record GetMyTcApplicationsQuery(Guid StudentId) : IRequest<Result<IReadOnlyList<TcApplicationDto>>>;
