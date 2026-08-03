using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExamById;

public record GetExamByIdQuery(Guid Id) : IRequest<Result<ExamDetailDto>>;
