using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Models;

public record FeeInvoiceSearchParams(
    string? SearchTerm = null,
    Guid? StudentId = null,
    Guid? DepartmentId = null,
    int? Semester = null,
    string? AcademicYear = null,
    FeeType? FeeType = null,
    PaymentStatus? Status = null,
    DateOnly? DueDateFrom = null,
    DateOnly? DueDateTo = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "DueDate",
    bool SortDescending = false
);
