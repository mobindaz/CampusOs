namespace CampusLifeOS.Domain.Interfaces;

using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Domain.Models;

public interface IAnalyticsRepository
{
    Task<UserActivityMetricsModel> GetUserActivityAnalyticsAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<AttendanceHeatmapModel> GetAttendanceHeatmapAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<IReadOnlyList<DepartmentPerformanceModel>> GetDepartmentPerformanceAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<RevenueAnalyticsModel> GetRevenueAnalyticsAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<ComplaintsAnalyticsModel> GetComplaintsAnalyticsAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<LibraryAnalyticsModel> GetLibraryAnalyticsAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<PlacementAnalyticsModel> GetPlacementAnalyticsAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<TransportAnalyticsModel> GetTransportAnalyticsAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
    Task<ExecutiveDashboardModel> GetExecutiveDashboardAsync(AnalyticsSearchParams p, CancellationToken cancellationToken);
}
