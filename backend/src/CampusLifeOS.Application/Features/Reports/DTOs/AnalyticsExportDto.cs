namespace CampusLifeOS.Application.Features.Reports.DTOs;

public record AnalyticsExportDto(
    string ReportType,
    string Format,
    byte[] Data
);
