using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.UpdateComplaintStatus;

public record UpdateComplaintStatusCommand(UpdateComplaintStatusDto Data) : IRequest<Result<ComplaintDetailDto>>;
