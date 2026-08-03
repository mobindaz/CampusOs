using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Queries.GetMyComplaints;

public record GetMyComplaintsQuery : IRequest<Result<IReadOnlyList<ComplaintListItemDto>>>;
