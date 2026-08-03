using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Attendance;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using CampusLifeOS.Infrastructure.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class AttendanceRepository(ApplicationDbContext context) : IAttendanceRepository
{
    public async Task<AttendanceRecord?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await context.Set<AttendanceRecord>()
            .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<(IReadOnlyList<AttendanceRecord> Items, int TotalCount)> GetAllAsync(AttendanceSearchParams parameters, CancellationToken cancellationToken = default)
    {
        var query = BuildSearchQuery(parameters);

        var totalCount = await query.CountAsync(cancellationToken);

        // Sorting
        query = parameters.SortBy.ToLower() switch
        {
            "studentname" => parameters.SortDescending ? query.OrderByDescending(x => x.StudentName) : query.OrderBy(x => x.StudentName),
            "date" => parameters.SortDescending ? query.OrderByDescending(x => x.Date) : query.OrderBy(x => x.Date),
            _ => parameters.SortDescending ? query.OrderByDescending(x => x.Date) : query.OrderBy(x => x.Date)
        };

        var items = await query
            .Skip((parameters.PageNumber - 1) * parameters.PageSize)
            .Take(parameters.PageSize)
            .ToListAsync(cancellationToken);

        return (items, totalCount);
    }

    public async Task<AttendanceRecord?> GetByStudentAndCourseAsync(Guid studentId, Guid courseId, DateOnly date, CancellationToken cancellationToken = default)
    {
        return await context.Set<AttendanceRecord>()
            .FirstOrDefaultAsync(x => x.StudentId == studentId && x.CourseId == courseId && x.Date == date, cancellationToken);
    }

    public async Task<AttendanceSummaryModel> GetStudentAttendanceSummaryAsync(Guid studentId, Guid? courseId, CancellationToken cancellationToken = default)
    {
        var query = context.Set<AttendanceRecord>().Where(x => x.StudentId == studentId);
        if (courseId.HasValue)
        {
            query = query.Where(x => x.CourseId == courseId.Value);
        }

        var records = await query.ToListAsync(cancellationToken);
        if (!records.Any()) return new AttendanceSummaryModel { StudentId = studentId };

        var firstRecord = records.First();
        var total = records.Count;
        var present = records.Count(x => x.Status == AttendanceStatus.Present);
        var absent = records.Count(x => x.Status == AttendanceStatus.Absent);
        var late = records.Count(x => x.Status == AttendanceStatus.Late);
        var excused = records.Count(x => x.Status == AttendanceStatus.Excused);

        return new AttendanceSummaryModel
        {
            StudentId = studentId,
            StudentEnrollmentNumber = firstRecord.StudentEnrollmentNumber,
            StudentName = firstRecord.StudentName,
            CourseId = courseId ?? Guid.Empty,
            CourseCode = courseId.HasValue ? firstRecord.CourseCode : "Multiple",
            CourseName = courseId.HasValue ? firstRecord.CourseName : "Multiple",
            TotalClasses = total,
            PresentCount = present,
            AbsentCount = absent,
            LateCount = late,
            ExcusedCount = excused,
            AttendancePercentage = total > 0 ? ((double)present / total) * 100 : 0
        };
    }

    public async Task<IReadOnlyList<AttendanceShortageModel>> GetShortageListAsync(Guid? departmentId, string? section, double thresholdPercentage, CancellationToken cancellationToken = default)
    {
        var query = context.Set<AttendanceRecord>().AsQueryable();

        if (departmentId.HasValue)
        {
            query = query.Where(x => x.DepartmentId == departmentId.Value);
        }

        if (!string.IsNullOrWhiteSpace(section))
        {
            query = query.Where(x => x.Section == section);
        }

        var grouped = await query
            .GroupBy(x => new { x.StudentId, x.StudentEnrollmentNumber, x.StudentName, x.DepartmentId, x.Section, x.CourseCode, x.CourseName })
            .Select(g => new
            {
                g.Key.StudentId,
                g.Key.StudentEnrollmentNumber,
                g.Key.StudentName,
                g.Key.DepartmentId,
                g.Key.Section,
                g.Key.CourseCode,
                g.Key.CourseName,
                Total = g.Count(),
                Present = g.Count(x => x.Status == AttendanceStatus.Present)
            })
            .ToListAsync(cancellationToken);

        return grouped
            .Select(x => new AttendanceShortageModel
            {
                StudentId = x.StudentId,
                StudentEnrollmentNumber = x.StudentEnrollmentNumber,
                StudentName = x.StudentName,
                DepartmentName = x.DepartmentId.ToString(), // Or join with Department entity
                Section = x.Section,
                CourseCode = x.CourseCode,
                CourseName = x.CourseName,
                TotalClasses = x.Total,
                AttendedClasses = x.Present,
                Percentage = x.Total > 0 ? ((double)x.Present / x.Total) * 100 : 0
            })
            .Where(x => x.Percentage < thresholdPercentage)
            .ToList();
    }

    public async Task<AttendanceStatsModel> GetStatsAsync(DateOnly? date, Guid? departmentId, CancellationToken cancellationToken = default)
    {
        var query = context.Set<AttendanceRecord>().AsQueryable();

        if (date.HasValue)
        {
            query = query.Where(x => x.Date == date.Value);
        }

        if (departmentId.HasValue)
        {
            query = query.Where(x => x.DepartmentId == departmentId.Value);
        }

        var records = await query.ToListAsync(cancellationToken);

        if (!records.Any()) return new AttendanceStatsModel();

        return new AttendanceStatsModel
        {
            TotalRecords = records.Count,
            PresentCount = records.Count(x => x.Status == AttendanceStatus.Present),
            AbsentCount = records.Count(x => x.Status == AttendanceStatus.Absent),
            LateCount = records.Count(x => x.Status == AttendanceStatus.Late),
            ExcusedCount = records.Count(x => x.Status == AttendanceStatus.Excused),
            AverageAttendancePercentage = records.Count > 0 ? ((double)records.Count(x => x.Status == AttendanceStatus.Present) / records.Count) * 100 : 0,
            StatusBreakdown = records.GroupBy(x => x.Status.ToString()).ToDictionary(g => g.Key, g => g.Count()),
            DepartmentBreakdown = records.GroupBy(x => x.DepartmentId.ToString()).ToDictionary(g => g.Key, g => (double)g.Count())
        };
    }

    public async Task<IReadOnlyList<AttendanceRecord>> GetAllForExportAsync(AttendanceSearchParams parameters, CancellationToken cancellationToken = default)
    {
        var query = BuildSearchQuery(parameters);
        return await query.ToListAsync(cancellationToken);
    }

    public async Task AddAsync(AttendanceRecord record, CancellationToken cancellationToken = default)
    {
        await context.Set<AttendanceRecord>().AddAsync(record, cancellationToken);
    }

    public async Task AddRangeAsync(IEnumerable<AttendanceRecord> records, CancellationToken cancellationToken = default)
    {
        await context.Set<AttendanceRecord>().AddRangeAsync(records, cancellationToken);
    }

    public Task UpdateAsync(AttendanceRecord record, CancellationToken cancellationToken = default)
    {
        context.Set<AttendanceRecord>().Update(record);
        return Task.CompletedTask;
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var record = await GetByIdAsync(id, cancellationToken);
        if (record == null) return false;

        record.SoftDelete();
        return true;
    }

    public async Task<bool> ExistsAsync(Guid studentId, Guid courseId, DateOnly date, AttendanceType type, CancellationToken cancellationToken = default)
    {
        return await context.Set<AttendanceRecord>()
            .AnyAsync(x => x.StudentId == studentId && x.CourseId == courseId && x.Date == date && x.Type == type, cancellationToken);
    }

    private IQueryable<AttendanceRecord> BuildSearchQuery(AttendanceSearchParams parameters)
    {
        var query = context.Set<AttendanceRecord>().AsQueryable();

        if (!string.IsNullOrWhiteSpace(parameters.SearchTerm))
        {
            var search = $"%{parameters.SearchTerm}%";
            query = query.Where(x => 
                EF.Functions.ILike(x.StudentName, search) ||
                EF.Functions.ILike(x.StudentEnrollmentNumber, search) ||
                EF.Functions.ILike(x.CourseCode, search) ||
                EF.Functions.ILike(x.CourseName, search));
        }

        if (parameters.StudentId.HasValue)
            query = query.Where(x => x.StudentId == parameters.StudentId.Value);
            
        if (parameters.DepartmentId.HasValue)
            query = query.Where(x => x.DepartmentId == parameters.DepartmentId.Value);
            
        if (parameters.CourseId.HasValue)
            query = query.Where(x => x.CourseId == parameters.CourseId.Value);
            
        if (!string.IsNullOrWhiteSpace(parameters.Section))
            query = query.Where(x => x.Section == parameters.Section);
            
        if (!string.IsNullOrWhiteSpace(parameters.AcademicYear))
            query = query.Where(x => x.AcademicYear == parameters.AcademicYear);
            
        if (parameters.Status.HasValue)
            query = query.Where(x => x.Status == parameters.Status.Value);
            
        if (parameters.Type.HasValue)
            query = query.Where(x => x.Type == parameters.Type.Value);
            
        if (parameters.DateFrom.HasValue)
            query = query.Where(x => x.Date >= parameters.DateFrom.Value);
            
        if (parameters.DateTo.HasValue)
            query = query.Where(x => x.Date <= parameters.DateTo.Value);

        return query;
    }
}
