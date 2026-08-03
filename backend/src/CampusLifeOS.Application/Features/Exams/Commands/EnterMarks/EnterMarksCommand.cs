using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.EnterMarks;

public record EnterMarksCommand(EnterMarksDto Data) : IRequest<Result<ExamResultDto>>;
