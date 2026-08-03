using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Attendance.DTOs;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Attendance.Queries.GetAttendanceRecords;

public class GetAttendanceRecordsQueryHandler(
    IAttendanceRepository attendanceRepository,
    IMapper mapper) : IRequestHandler<GetAttendanceRecordsQuery, Result<PaginatedList<AttendanceRecordDto>>>
{
    public async Task<Result<PaginatedList<AttendanceRecordDto>>> Handle(GetAttendanceRecordsQuery request, CancellationToken cancellationToken)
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
            DateTo = request.DateTo,
            IsShortageOnly = request.IsShortageOnly,
            PageNumber = request.PageNumber,
            PageSize = request.PageSize,
            SortBy = request.SortBy,
            SortDescending = request.SortDescending
        };

        var (items, totalCount) = await attendanceRepository.GetAllAsync(searchParams, cancellationToken);

        var dtos = mapper.Map<List<AttendanceRecordDto>>(items);

        var paginatedList = new PaginatedList<AttendanceRecordDto>(dtos, totalCount, request.PageNumber, request.PageSize);

        return Result<PaginatedList<AttendanceRecordDto>>.Success(paginatedList);
    }
}
