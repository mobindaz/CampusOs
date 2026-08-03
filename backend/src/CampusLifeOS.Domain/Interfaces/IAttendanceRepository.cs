using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Entities.Attendance;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Domain.Interfaces;

/// <summary>
/// Repository interface for managing Attendance records.
/// </summary>
public interface IAttendanceRepository
{
    Task<AttendanceRecord?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<(IReadOnlyList<AttendanceRecord> Items, int TotalCount)> GetAllAsync(AttendanceSearchParams parameters, CancellationToken cancellationToken = default);
    Task<AttendanceRecord?> GetByStudentAndCourseAsync(Guid studentId, Guid courseId, DateOnly date, CancellationToken cancellationToken = default);
    Task<AttendanceSummaryModel> GetStudentAttendanceSummaryAsync(Guid studentId, Guid? courseId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<AttendanceShortageModel>> GetShortageListAsync(Guid? departmentId, string? section, double thresholdPercentage, CancellationToken cancellationToken = default);
    Task<AttendanceStatsModel> GetStatsAsync(DateOnly? date, Guid? departmentId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<AttendanceRecord>> GetAllForExportAsync(AttendanceSearchParams parameters, CancellationToken cancellationToken = default);
    Task AddAsync(AttendanceRecord record, CancellationToken cancellationToken = default);
    Task AddRangeAsync(IEnumerable<AttendanceRecord> records, CancellationToken cancellationToken = default);
    Task UpdateAsync(AttendanceRecord record, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
    Task<bool> ExistsAsync(Guid studentId, Guid courseId, DateOnly date, AttendanceType type, CancellationToken cancellationToken = default);
}
