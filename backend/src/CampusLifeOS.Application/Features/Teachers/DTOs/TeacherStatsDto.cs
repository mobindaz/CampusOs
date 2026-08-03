using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Teachers.DTOs;

public record TeacherStatsDto(
    int TotalTeachers,
    int ActiveTeachers,
    int OnLeaveTeachers,
    int PhDHolders,
    int TotalProfessors,
    int TotalAssociateProfessors,
    int TotalAssistantProfessors,
    Dictionary<string, int> DepartmentBreakdown,
    Dictionary<string, int> DesignationBreakdown
);
