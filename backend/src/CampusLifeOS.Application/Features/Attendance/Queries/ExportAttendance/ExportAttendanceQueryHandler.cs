using System.Collections.Generic;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.ExportAttendance;

public class ExportAttendanceQueryHandler(
    IAttendanceRepository attendanceRepository,
    IMapper mapper) : IRequestHandler<ExportAttendanceQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportAttendanceQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new AttendanceSearchParams
        {
            SearchTerm = request.SearchTerm,
            StudentId = request.StudentId,
            DepartmentId = request.DepartmentId,
            CourseId = request.CourseId,
            Section = request.Section,
            AcademicYear = request.AcademicYear,
            Status = request.Status,
            Type = request.Type,
            DateFrom = request.DateFrom,
            DateTo = request.DateTo
        };

        var records = await attendanceRepository.GetAllForExportAsync(searchParams, cancellationToken);
        var exportDtos = mapper.Map<List<AttendanceExportDto>>(records);

        // NOTE: For a real application, you would use EPPlus or ClosedXML for Excel, and iText7 or similar for PDF.
        // Returning a dummy CSV for simplicity in this generated code block.
        var sb = new StringBuilder();
        sb.AppendLine("Date,EnrollmentNumber,StudentName,Department,CourseCode,CourseName,Section,Status,Type,MarkedBy,Remarks,TimeIn,TimeOut");

        foreach (var dto in exportDtos)
        {
            sb.AppendLine($"{dto.Date},{dto.EnrollmentNumber},{dto.StudentName},{dto.Department},{dto.CourseCode},{dto.CourseName},{dto.Section},{dto.Status},{dto.Type},{dto.MarkedBy},{dto.Remarks},{dto.TimeIn},{dto.TimeOut}");
        }

        var fileBytes = Encoding.UTF8.GetBytes(sb.ToString());
        return Result<byte[]>.Success(fileBytes);
    }
}
