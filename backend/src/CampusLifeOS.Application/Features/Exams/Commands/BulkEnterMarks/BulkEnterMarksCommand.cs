using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.BulkEnterMarks;

public record BulkEnterMarksCommand(BulkEnterMarksDto Data) : IRequest<Result<int>>;
