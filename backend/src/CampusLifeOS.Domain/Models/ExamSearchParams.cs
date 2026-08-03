using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record ExamSearchParams(
    string? SearchTerm = null,
    Guid? DepartmentId = null,
    Guid? CourseId = null,
    int? Semester = null,
    string? AcademicYear = null,
    ExamType? ExamType = null,
    ExamStatus? Status = null,
    DateOnly? ExamDateFrom = null,
    DateOnly? ExamDateTo = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "ExamDate",
    bool SortDescending = true
);
