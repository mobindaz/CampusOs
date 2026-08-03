using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.CreateExam;

public record CreateExamCommand(CreateExamDto Data) : IRequest<Result<ExamDetailDto>>;
