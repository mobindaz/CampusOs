using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.ExportStudents;

public class ExportStudentsQueryHandler : IRequestHandler<ExportStudentsQuery, Result<byte[]>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IExcelExportService _excelExportService;
    private readonly IPdfExportService _pdfExportService;
    private readonly IMapper _mapper;

    public ExportStudentsQueryHandler(
        IStudentRepository studentRepository,
        IExcelExportService excelExportService,
        IPdfExportService pdfExportService,
        IMapper mapper)
    {
        _studentRepository = studentRepository;
        _excelExportService = excelExportService;
        _pdfExportService = pdfExportService;
        _mapper = mapper;
    }

    public async Task<Result<byte[]>> Handle(ExportStudentsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new StudentSearchParams
        {
            SearchTerm = request.SearchTerm,
            DepartmentId = request.DepartmentId,
            Status = request.Status,
            Gender = request.Gender,
            Semester = request.Semester,
            AcademicYear = request.AcademicYear,
            AdmissionType = request.AdmissionType,
            Category = request.Category,
            IsHostelResident = request.IsHostelResident,
            IsTransportUser = request.IsTransportUser,
            SortBy = request.SortBy,
            SortDescending = request.SortDescending,
            PageSize = 10000,
            PageNumber = 1
        };

        var students = await _studentRepository.GetAllForExportAsync(searchParams, cancellationToken);
        var dtos = _mapper.Map<List<StudentExportDto>>(students);

        byte[] fileBytes;

        if (request.ExportFormat.Equals("excel", StringComparison.OrdinalIgnoreCase))
        {
            fileBytes = await _excelExportService.ExportStudentsAsync(dtos, cancellationToken);
        }
        else if (request.ExportFormat.Equals("pdf", StringComparison.OrdinalIgnoreCase))
        {
            fileBytes = await _pdfExportService.ExportStudentsAsync(dtos, cancellationToken);
        }
        else
        {
            return Result<byte[]>.Failure("STU_002", "Unsupported export format");
        }

        return Result<byte[]>.Success(fileBytes);
    }
}
