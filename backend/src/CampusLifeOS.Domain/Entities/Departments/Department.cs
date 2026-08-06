using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Departments;

namespace CampusLifeOS.Domain.Entities.Departments;

public class Department : AuditableEntity
{
    public string Code { get; private set; }
    public string Name { get; private set; }
    public string Description { get; private set; }
    public Guid? HeadOfDepartmentId { get; private set; }
    public string? HeadOfDepartmentName { get; private set; }
    public string ContactEmail { get; private set; }
    public string ContactPhone { get; private set; }
    public string BuildingName { get; private set; }
    public string RoomNumber { get; private set; }
    public int TotalFaculty { get; private set; }
    public int TotalStudents { get; private set; }
    public Guid? CollegeId { get; private set; }
    public virtual College? College { get; private set; }
    public ICollection<CourseProgram> Programs { get; private set; }

    private Department()
    {
        Code = string.Empty;
        Name = string.Empty;
        Description = string.Empty;
        ContactEmail = string.Empty;
        ContactPhone = string.Empty;
        BuildingName = string.Empty;
        RoomNumber = string.Empty;
        Programs = new List<CourseProgram>();
    }

    public static Department Create(
        string code,
        string name,
        string description,
        string contactEmail,
        string contactPhone,
        string buildingName,
        string roomNumber,
        Guid? headOfDepartmentId = null,
        string? headOfDepartmentName = null)
    {
        var department = new Department
        {
            Id = Guid.NewGuid(),
            Code = code,
            Name = name,
            Description = description,
            ContactEmail = contactEmail,
            ContactPhone = contactPhone,
            BuildingName = buildingName,
            RoomNumber = roomNumber,
            HeadOfDepartmentId = headOfDepartmentId,
            HeadOfDepartmentName = headOfDepartmentName,
            Status = DepartmentStatus.Active,
            TotalFaculty = 0,
            TotalStudents = 0
        };

        department.DomainEvents.Add(new DepartmentCreatedDomainEvent(department.Id, department.Code, department.Name));

        return department;
    }

    public void Update(
        string code,
        string name,
        string description,
        string contactEmail,
        string contactPhone,
        string buildingName,
        string roomNumber,
        DepartmentStatus status)
    {
        Code = code;
        Name = name;
        Description = description;
        ContactEmail = contactEmail;
        ContactPhone = contactPhone;
        BuildingName = buildingName;
        RoomNumber = roomNumber;
        Status = status;
    }

    public void UpdateHOD(Guid? id, string? name)
    {
        HeadOfDepartmentId = id;
        HeadOfDepartmentName = name;
    }

    public void SetCounts(int facultyCount, int studentCount)
    {
        TotalFaculty = facultyCount;
        TotalStudents = studentCount;
    }
}
