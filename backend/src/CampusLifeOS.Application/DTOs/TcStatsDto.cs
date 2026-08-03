using System.Collections.Generic;

namespace CampusLifeOS.Application.DTOs;

public record TcStatsDto(
    int TotalApplications,
    int PendingApplications,
    int ApprovedApplications,
    int RejectedApplications,
    int CertificatesGenerated,
    decimal AverageProcessingDays,
    Dictionary<string, TcStepStatsDto> StepWiseStats
);

public record TcStepStatsDto(
    int Pending,
    int Approved,
    int Rejected
);
