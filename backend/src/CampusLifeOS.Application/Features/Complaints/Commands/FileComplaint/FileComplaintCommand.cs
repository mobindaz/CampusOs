using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Complaints.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.FileComplaint;

public record FileComplaintCommand(FileComplaintDto Data) : IRequest<Result<ComplaintDetailDto>>;
