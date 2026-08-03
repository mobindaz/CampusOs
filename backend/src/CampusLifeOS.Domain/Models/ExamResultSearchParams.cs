using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record ExamResultSearchParams(
    string? SearchTerm = null,
    Guid? ExamId = null,
    Guid? StudentId = null,
    Guid? DepartmentId = null,
    Grade? Grade = null,
    bool? IsPassedOnly = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "MarksObtained",
    bool SortDescending = true
);
