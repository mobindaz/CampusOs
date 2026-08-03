using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetComplaintById;

public record GetComplaintByIdQuery(Guid Id) : IRequest<Result<ComplaintDetailDto>>;
