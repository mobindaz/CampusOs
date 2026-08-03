using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.AddComplaintComment;

public record AddComplaintCommentCommand(AddCommentDto Data) : IRequest<Result<ComplaintCommentDto>>;
