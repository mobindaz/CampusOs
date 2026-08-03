using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record TcApplicationSearchParams(
    string? SearchTerm = null,
    TcApplicationStatus? Status = null,
    string? StudentDepartment = null,
    Guid? WorkflowTemplateId = null,
    DateTime? DateFrom = null,
    DateTime? DateTo = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "AppliedAt",
    bool SortDescending = true
);
