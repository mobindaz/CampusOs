namespace CampusLifeOS.Application.Features.Reports.Queries.ExportAnalyticsReport;

using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

public class ExportAnalyticsReportQueryHandler(IAnalyticsRepository analyticsRepository) 
    : IRequestHandler<ExportAnalyticsReportQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportAnalyticsReportQuery request, CancellationToken cancellationToken)
    {
        var dashboard = await analyticsRepository.GetExecutiveDashboardAsync(request.SearchParams, cancellationToken);
        byte[] dummyData = System.Text.Encoding.UTF8.GetBytes($"Report exported in {request.Format}. Total students: {dashboard.TotalStudents}");
        return Result<byte[]>.Success(dummyData);
    }
}
