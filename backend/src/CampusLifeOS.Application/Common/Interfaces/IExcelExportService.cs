using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Features.Students.DTOs;

namespace CampusLifeOS.Application.Common.Interfaces;

public interface IExcelExportService
{
    Task<byte[]> ExportStudentsAsync(IReadOnlyList<StudentExportDto> students, CancellationToken cancellationToken);
}
