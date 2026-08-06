using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Teachers;

namespace CampusLifeOS.Domain.Entities.Teachers;

public class Teacher : AuditableEntity
{
    public string EmployeeCode { get; private set; } = string.Empty;
    public string FirstName { get; private set; } = string.Empty;
    public string LastName { get; private set; } = string.Empty;
    public string? MiddleName { get; private set; }
    public string Email { get; private set; } = string.Empty;
    public string PhoneNumber { get; private set; } = string.Empty;
    public string? AlternatePhone { get; private set; }
    public DateOnly DateOfBirth { get; private set; }
    public Gender Gender { get; private set; }
    public BloodGroup BloodGroup { get; private set; }
    public string? ProfilePhotoUrl { get; private set; }
    public string? AadhaarNumber { get; private set; }
    public string? PanNumber { get; private set; }
    public Qualification Qualification { get; private set; }
    public string Specialization { get; private set; } = string.Empty;
    public int ExperienceYears { get; private set; }
    public Designation Designation { get; private set; }
    public EmploymentType EmploymentType { get; private set; }
    public TeacherStatus Status { get; private set; }
    public Guid? UserId { get; private set; }
    public Guid DepartmentId { get; private set; }
    public string DepartmentName { get; private set; } = string.Empty;
    public string? AssignedDepartmentIdsJson { get; private set; }
    public int WeeklyWorkloadHours { get; private set; } = 18;
    public string? AssignedClassesJson { get; private set; }
    public string? TimetableScheduleJson { get; private set; }
    public DateOnly JoiningDate { get; private set; }
    public decimal Salary { get; private set; }
    public string? OfficeRoomNumber { get; private set; }
    public string? BiometricId { get; private set; }

    // Address
    public string CurrentAddressLine1 { get; private set; } = string.Empty;
    public string? CurrentAddressLine2 { get; private set; }
    public string CurrentCity { get; private set; } = string.Empty;
    public string CurrentState { get; private set; } = string.Empty;
    public string CurrentPincode { get; private set; } = string.Empty;
    public string CurrentCountry { get; private set; } = string.Empty;

    public string PermanentAddressLine1 { get; private set; } = string.Empty;
    public string? PermanentAddressLine2 { get; private set; }
    public string PermanentCity { get; private set; } = string.Empty;
    public string PermanentState { get; private set; } = string.Empty;
    public string PermanentPincode { get; private set; } = string.Empty;
    public string PermanentCountry { get; private set; } = string.Empty;
    public bool IsSameAsPermanent { get; private set; }

    // Emergency Contact
    public string EmergencyContactName { get; private set; } = string.Empty;
    public string EmergencyContactPhone { get; private set; } = string.Empty;
    public string EmergencyContactRelation { get; private set; } = string.Empty;

    // Navigation
    private readonly List<TeacherSubject> _subjects = new();
    public ICollection<TeacherSubject> Subjects => _subjects;

    private readonly List<TeacherDocument> _documents = new();
    public ICollection<TeacherDocument> Documents => _documents;

    public string FullName => $"{FirstName} {MiddleName ?? ""} {LastName}".Trim();

    private Teacher() { } // EF Core

    public static Teacher Create(
        string firstName,
        string lastName,
        string email,
        string phoneNumber,
        DateOnly dateOfBirth,
        Gender gender,
        Qualification qualification,
        Designation designation,
        Guid departmentId,
        string departmentName,
        DateOnly joiningDate,
        EmploymentType employmentType)
    {
        var teacher = new Teacher
        {
            Id = Guid.NewGuid(),
            FirstName = firstName,
            LastName = lastName,
            Email = email,
            PhoneNumber = phoneNumber,
            DateOfBirth = dateOfBirth,
            Gender = gender,
            Qualification = qualification,
            Designation = designation,
            DepartmentId = departmentId,
            DepartmentName = departmentName,
            JoiningDate = joiningDate,
            EmploymentType = employmentType,
            Status = TeacherStatus.Active
        };

        teacher.AddDomainEvent(new TeacherCreatedDomainEvent(teacher.Id, teacher.EmployeeCode, teacher.FullName, teacher.Email));

        return teacher;
    }

    public void SetEmployeeCode(string code)
    {
        EmployeeCode = code;
    }

    public void Update(
        string firstName,
        string lastName,
        string? middleName,
        string email,
        string phoneNumber,
        string? alternatePhone,
        DateOnly dateOfBirth,
        Gender gender,
        BloodGroup bloodGroup,
        string? aadhaarNumber,
        string? panNumber,
        Qualification qualification,
        string specialization,
        int experienceYears,
        decimal salary,
        string? officeRoomNumber,
        string? biometricId,
        string currentAddressLine1,
        string? currentAddressLine2,
        string currentCity,
        string currentState,
        string currentPincode,
        string currentCountry,
        string permanentAddressLine1,
        string? permanentAddressLine2,
        string permanentCity,
        string permanentState,
        string permanentPincode,
        string permanentCountry,
        bool isSameAsPermanent,
        string emergencyContactName,
        string emergencyContactPhone,
        string emergencyContactRelation)
    {
        FirstName = firstName;
        LastName = lastName;
        MiddleName = middleName;
        Email = email;
        PhoneNumber = phoneNumber;
        AlternatePhone = alternatePhone;
        DateOfBirth = dateOfBirth;
        Gender = gender;
        BloodGroup = bloodGroup;
        AadhaarNumber = aadhaarNumber;
        PanNumber = panNumber;
        Qualification = qualification;
        Specialization = specialization;
        ExperienceYears = experienceYears;
        Salary = salary;
        OfficeRoomNumber = officeRoomNumber;
        BiometricId = biometricId;
        CurrentAddressLine1 = currentAddressLine1;
        CurrentAddressLine2 = currentAddressLine2;
        CurrentCity = currentCity;
        CurrentState = currentState;
        CurrentPincode = currentPincode;
        CurrentCountry = currentCountry;
        PermanentAddressLine1 = permanentAddressLine1;
        PermanentAddressLine2 = permanentAddressLine2;
        PermanentCity = permanentCity;
        PermanentState = permanentState;
        PermanentPincode = permanentPincode;
        PermanentCountry = permanentCountry;
        IsSameAsPermanent = isSameAsPermanent;
        EmergencyContactName = emergencyContactName;
        EmergencyContactPhone = emergencyContactPhone;
        EmergencyContactRelation = emergencyContactRelation;
    }

    public void UpdateDesignationAndStatus(Designation designation, TeacherStatus status)
    {
        Designation = designation;
        
        if (Status != status)
        {
            var oldStatus = Status;
            Status = status;
            AddDomainEvent(new TeacherStatusChangedDomainEvent(Id, oldStatus, status));
        }
    }

    public void UpdateWorkloadAndTimetable(int workloadHours, string? assignedClassesJson, string? timetableScheduleJson, string? assignedDepartmentIdsJson = null)
    {
        WeeklyWorkloadHours = workloadHours;
        AssignedClassesJson = assignedClassesJson;
        TimetableScheduleJson = timetableScheduleJson;
        if (!string.IsNullOrEmpty(assignedDepartmentIdsJson))
        {
            AssignedDepartmentIdsJson = assignedDepartmentIdsJson;
        }
    }

    public void SetProfilePhoto(string url)
    {
        ProfilePhotoUrl = url;
    }

    public void Activate()
    {
        if (Status != TeacherStatus.Active)
        {
            var oldStatus = Status;
            Status = TeacherStatus.Active;
            AddDomainEvent(new TeacherStatusChangedDomainEvent(Id, oldStatus, Status));
        }
    }

    public void Deactivate()
    {
        if (Status != TeacherStatus.OnLeave)
        {
            var oldStatus = Status;
            Status = TeacherStatus.OnLeave;
            AddDomainEvent(new TeacherStatusChangedDomainEvent(Id, oldStatus, Status));
        }
    }
}
