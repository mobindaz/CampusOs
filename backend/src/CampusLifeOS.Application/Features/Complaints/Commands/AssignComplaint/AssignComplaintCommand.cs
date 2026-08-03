using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.AssignComplaint;

public record AssignComplaintCommand(AssignComplaintDto Data) : IRequest<Result<ComplaintDetailDto>>;
