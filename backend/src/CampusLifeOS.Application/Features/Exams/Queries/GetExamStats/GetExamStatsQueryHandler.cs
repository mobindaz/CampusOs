using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExamStats;

public class GetExamStatsQueryHandler(IExamResultRepository resultRepository) : IRequestHandler<GetExamStatsQuery, Result<ExamStatsDto>>
{
    public async Task<Result<ExamStatsDto>> Handle(GetExamStatsQuery request, CancellationToken cancellationToken)
    {
        var statsModel = await resultRepository.GetStatsAsync(request.ExamId, request.DepartmentId, cancellationToken);

        var dto = new ExamStatsDto(
            statsModel.TotalExamsScheduled,
            statsModel.TotalResultsEntered,
            statsModel.TotalPassed,
            statsModel.TotalFailed,
            statsModel.OverallPassPercentage,
            statsModel.AverageMarksPercentage,
            statsModel.GradeDistribution
        );

        return Result<ExamStatsDto>.Success(dto);
    }
}
