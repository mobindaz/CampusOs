using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.DeleteExam;

public record DeleteExamCommand(Guid Id) : IRequest<Result>;
