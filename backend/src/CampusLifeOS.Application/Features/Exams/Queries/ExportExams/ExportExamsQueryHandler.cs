using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Exams.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Queries.ExportExams;

public class ExportExamsQueryHandler(IExamRepository examRepository) : IRequestHandler<ExportExamsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportExamsQuery request, CancellationToken cancellationToken)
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
            1,
            int.MaxValue,
            "ExamDate",
            false
        );

        var exams = await examRepository.GetAllForExportAsync(searchParams, cancellationToken);

        var exportDtos = exams.Select(e => new ExamExportDto(
            e.Title,
            e.ExamType,
            e.CourseCode,
            e.CourseName,
            e.Semester,
            e.AcademicYear,
            e.ExamDate,
            $"{e.StartTime} - {e.EndTime}",
            e.TotalMarks,
            e.PassingMarks,
            e.Venue,
            e.Status
        )).ToList();

        // Placeholder for real export logic (Excel/PDF)
        byte[] fileBytes = Array.Empty<byte>();

        return Result<byte[]>.Success(fileBytes);
    }
}
