using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.UpdateExam;

public record UpdateExamCommand(Guid Id, UpdateExamDto Data) : IRequest<Result<ExamDetailDto>>;
