namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record UserActivityMetricsModel(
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
