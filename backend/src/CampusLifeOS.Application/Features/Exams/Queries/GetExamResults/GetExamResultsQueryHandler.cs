using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExamResults;

public class GetExamResultsQueryHandler(IExamResultRepository resultRepository) : IRequestHandler<GetExamResultsQuery, Result<PaginatedList<ExamResultDto>>>
{
    public async Task<Result<PaginatedList<ExamResultDto>>> Handle(GetExamResultsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new ExamResultSearchParams(
            request.SearchTerm,
            request.ExamId,
            request.StudentId,
            request.DepartmentId,
            request.Grade,
            request.IsPassedOnly,
            request.PageNumber,
            request.PageSize,
            request.SortBy,
            request.SortDescending
        );

        var (items, totalCount) = await resultRepository.GetAllAsync(searchParams, cancellationToken);

        var dtos = items.Select(r => new ExamResultDto(
            r.Id,
            r.ExamId,
            r.ExamTitle,
            r.StudentId,
            r.StudentEnrollmentNumber,
            r.StudentName,
            r.MarksObtained,
            r.MaxMarks,
            r.Percentage,
            r.Grade,
            r.Grade.ToString(),
            r.IsPassed,
            r.Remarks
        )).ToList();

        var paginatedList = new PaginatedList<ExamResultDto>(dtos, totalCount, request.PageNumber, request.PageSize);
        return Result<PaginatedList<ExamResultDto>>.Success(paginatedList);
    }
}
