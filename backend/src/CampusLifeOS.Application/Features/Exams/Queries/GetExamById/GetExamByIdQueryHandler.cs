using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.GetExamById;

public class GetExamByIdQueryHandler(IExamRepository examRepository) : IRequestHandler<GetExamByIdQuery, Result<ExamDetailDto>>
{
    public async Task<Result<ExamDetailDto>> Handle(GetExamByIdQuery request, CancellationToken cancellationToken)
    {
        var exam = await examRepository.GetByIdAsync(request.Id, cancellationToken, includeResults: true);
        
        if (exam == null)
            return Result<ExamDetailDto>.Failure("Exam not found");

        var dto = new ExamDetailDto(
            exam.Id,
            exam.Title,
            exam.ExamType,
            exam.ExamType.ToString(),
            exam.DepartmentId,
            exam.DepartmentName,
            exam.CourseId,
            exam.CourseCode,
            exam.CourseName,
            exam.Semester,
            exam.AcademicYear,
            exam.ExamDate,
            exam.StartTime,
            exam.EndTime,
            exam.TotalMarks,
            exam.PassingMarks,
            exam.Venue,
            exam.Status,
            exam.Status.ToString(),
            exam.CreatedAt,
            exam.Results.Count,
            exam.Results.Count(r => r.IsPassed),
            exam.Results.Select(r => new ExamResultDto(
                r.Id, r.ExamId, r.ExamTitle, r.StudentId, r.StudentEnrollmentNumber, r.StudentName,
                r.MarksObtained, r.MaxMarks, r.Percentage, r.Grade, r.Grade.ToString(), r.IsPassed, r.Remarks
            )).ToList()
        );

        return Result<ExamDetailDto>.Success(dto);
    }
}
