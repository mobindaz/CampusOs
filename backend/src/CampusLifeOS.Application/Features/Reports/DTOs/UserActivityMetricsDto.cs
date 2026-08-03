namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;
using CampusLifeOS.Domain.Models;

public record UserActivityMetricsDto(
    int TotalLogins,
    int ActiveUsersCount,
    int InactiveUsersCount,
    List<UserLoginStatModel> MostLoggedInUsers,
    List<UserLoginStatModel> LeastLoggedInUsers,
    List<StudentActivityStatModel> MostActiveStudents,
    List<StudentActivityStatModel> InactiveStudents,
    List<FeatureStatModel> MostUsedFeatures,
    List<PageStatModel> MostOpenedPages,
    List<NoteStatModel> MostDownloadedNotes
);
