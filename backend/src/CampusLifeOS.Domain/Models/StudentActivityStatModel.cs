namespace CampusLifeOS.Domain.Models;

using System;

public record StudentActivityStatModel(
    Guid StudentId,
    string EnrollmentNumber,
    string FullName,
    string DepartmentName,
    double ActivityScore,
    int InactiveDaysCount
);
