using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.PublishResults;

public record PublishResultsCommand(Guid ExamId) : IRequest<Result<ExamDetailDto>>;
