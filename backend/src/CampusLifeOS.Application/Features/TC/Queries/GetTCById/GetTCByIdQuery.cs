using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.GetTCById;

public record GetTCByIdQuery(Guid Id) : IRequest<Result<TCApplicationDto>>;
