using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExams;

public class GetExamsQueryHandler(IExamRepository examRepository) : IRequestHandler<GetExamsQuery, Result<PaginatedList<ExamListItemDto>>>
{
    public async Task<Result<PaginatedList<ExamListItemDto>>> Handle(GetExamsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new ExamSearchParams(
            request.SearchTerm,
            request.DepartmentId,
            request.CourseId,
            request.Semester,
            request.AcademicYear,
            request.ExamType,
            request.Status,
            request.ExamDateFrom,
            request.ExamDateTo,
            request.PageNumber,
            request.PageSize,
            request.SortBy,
            request.SortDescending
        );

        var (items, totalCount) = await examRepository.GetAllAsync(searchParams, cancellationToken);

        var dtos = items.Select(e => new ExamListItemDto(
            e.Id,
            e.Title,
            e.ExamType,
            e.ExamType.ToString(),
            e.DepartmentId,
            e.DepartmentName,
            e.CourseId,
            e.CourseCode,
            e.CourseName,
            e.Semester,
            e.AcademicYear,
            e.ExamDate,
            e.StartTime,
            e.EndTime,
            e.TotalMarks,
            e.PassingMarks,
            e.Venue,
            e.Status,
            e.Status.ToString()
        )).ToList();

        var paginatedList = new PaginatedList<ExamListItemDto>(dtos, totalCount, request.PageNumber, request.PageSize);
        return Result<PaginatedList<ExamListItemDto>>.Success(paginatedList);
    }
}
