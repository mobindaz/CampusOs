using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetStudentFeeSummary;

public record GetStudentFeeSummaryQuery(Guid StudentId) : IRequest<Result<StudentFeeSummaryDto>>;
