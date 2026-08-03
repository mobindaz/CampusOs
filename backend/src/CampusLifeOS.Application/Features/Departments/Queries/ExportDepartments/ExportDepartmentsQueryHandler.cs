using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.ExportDepartments;

public class ExportDepartmentsQueryHandler(
    IDepartmentRepository departmentRepository,
    IExportService exportService,
    IMapper mapper) : IRequestHandler<ExportDepartmentsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportDepartmentsQuery request, CancellationToken cancellationToken)
    {
        var items = await departmentRepository.GetAllForExportAsync(request.Parameters, cancellationToken);
        var dtos = mapper.Map<List<DepartmentExportDto>>(items);

        byte[] exportData;
        
        if (request.Format.Equals("excel", StringComparison.OrdinalIgnoreCase))
        {
            exportData = await exportService.ExportToExcelAsync(dtos, cancellationToken);
        }
        else if (request.Format.Equals("pdf", StringComparison.OrdinalIgnoreCase))
        {
            exportData = await exportService.ExportToPdfAsync(dtos, cancellationToken);
        }
        else
        {
            return Result<byte[]>.Failure("Unsupported export format.");
        }

        return Result<byte[]>.Success(exportData);
    }
}
