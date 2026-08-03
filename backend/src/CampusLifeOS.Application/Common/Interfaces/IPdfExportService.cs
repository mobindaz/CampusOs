using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Features.Students.DTOs;

namespace CampusLifeOS.Application.Common.Interfaces;

public interface IPdfExportService
{
    Task<byte[]> ExportStudentsAsync(IReadOnlyList<StudentExportDto> students, CancellationToken cancellationToken);
    Task<byte[]> ExportStudentProfileAsync(StudentDetailDto student, CancellationToken cancellationToken);
}
