using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Fees;

public class FeeStructure : AuditableEntity
{
    public string Name { get; private set; } = string.Empty;
    public string AcademicYear { get; private set; } = string.Empty;
    public Guid DepartmentId { get; private set; }
    public string DepartmentName { get; private set; } = string.Empty;
    public int Semester { get; private set; }
    public FeeType FeeType { get; private set; }
    public decimal Amount { get; private set; }
    public DateOnly DueDate { get; private set; }
    public decimal LateFeePerDay { get; private set; }

    private FeeStructure() { } // EF Core

    public static FeeStructure Create(string name, string academicYear, Guid departmentId, string departmentName, int semester, FeeType feeType, decimal amount, DateOnly dueDate, decimal lateFeePerDay = 0)
    {
        return new FeeStructure
        {
            Id = Guid.NewGuid(),
            Name = name,
            AcademicYear = academicYear,
            DepartmentId = departmentId,
            DepartmentName = departmentName,
            Semester = semester,
            FeeType = feeType,
            Amount = amount,
            DueDate = dueDate,
            LateFeePerDay = lateFeePerDay
        };
    }

    public void Update(string name, string academicYear, Guid departmentId, string departmentName, int semester, FeeType feeType, decimal amount, DateOnly dueDate, decimal lateFeePerDay)
    {
        Name = name;
        AcademicYear = academicYear;
        DepartmentId = departmentId;
        DepartmentName = departmentName;
        Semester = semester;
        FeeType = feeType;
        Amount = amount;
        DueDate = dueDate;
        LateFeePerDay = lateFeePerDay;
    }
}
