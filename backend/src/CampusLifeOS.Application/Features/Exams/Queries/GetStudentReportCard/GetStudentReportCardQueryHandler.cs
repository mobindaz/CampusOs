using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetStudentReportCard;

public class GetStudentReportCardQueryHandler(IExamResultRepository resultRepository) : IRequestHandler<GetStudentReportCardQuery, Result<ReportCardDto>>
{
    public async Task<Result<ReportCardDto>> Handle(GetStudentReportCardQuery request, CancellationToken cancellationToken)
    {
        var reportModel = await resultRepository.GetStudentReportCardAsync(request.StudentId, request.AcademicYear, cancellationToken);

        if (reportModel == null)
            return Result<ReportCardDto>.Failure("No results found for student");

        var dto = new ReportCardDto(
            reportModel.StudentId,
            reportModel.EnrollmentNumber,
            reportModel.StudentName,
            reportModel.DepartmentName,
            reportModel.AcademicYear,
            reportModel.TotalExams,
            reportModel.TotalMarksObtained,
            reportModel.TotalMaxMarks,
            reportModel.OverallPercentage,
            reportModel.OverallGPA,
            reportModel.Results.Select(r => new ReportCardItemDto(
                r.CourseCode,
                r.CourseName,
                r.ExamTitle,
                r.ExamType,
                r.MarksObtained,
                r.MaxMarks,
                r.Grade,
                r.Grade.ToString(),
                r.IsPassed
            )).ToList()
        );

        return Result<ReportCardDto>.Success(dto);
    }
}
