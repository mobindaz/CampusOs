using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Students;

namespace CampusLifeOS.Domain.Entities.Students;

public class Student : AuditableEntity
{
    private readonly List<StudentDocument> _documents = new();

    public string EnrollmentNumber { get; private set; } = string.Empty;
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
    public string Nationality { get; private set; } = "Indian";
    public string? Religion { get; private set; }
    public Category Category { get; private set; }
    public string? MotherTongue { get; private set; }

    // Academic & Organizational Hierarchy
    public Guid? CollegeId { get; private set; }
    public Guid DepartmentId { get; private set; }
    public Guid? ProgramId { get; private set; }
    public Guid? SemesterId { get; private set; }
    public Guid? SectionId { get; private set; }
    public Guid? BatchId { get; private set; }
    public Guid? AcademicYearId { get; private set; }
    public string ProgramName { get; private set; } = string.Empty;
    public int Semester { get; private set; }
    public string AcademicYear { get; private set; } = string.Empty;
    public string? Section { get; private set; }
    public string? RollNumber { get; private set; }
    public string? CustomFieldsJson { get; private set; }

    // Address
    public string CurrentAddressLine1 { get; private set; } = string.Empty;
    public string? CurrentAddressLine2 { get; private set; }
    public string CurrentCity { get; private set; } = string.Empty;
    public string CurrentState { get; private set; } = string.Empty;
    public string CurrentPincode { get; private set; } = string.Empty;
    public string CurrentCountry { get; private set; } = string.Empty;
    public bool IsSameAsPermanent { get; private set; }
    public string PermanentAddressLine1 { get; private set; } = string.Empty;
    public string? PermanentAddressLine2 { get; private set; }
    public string PermanentCity { get; private set; } = string.Empty;
    public string PermanentState { get; private set; } = string.Empty;
    public string PermanentPincode { get; private set; } = string.Empty;
    public string PermanentCountry { get; private set; } = string.Empty;

    // Guardian
    public string FatherName { get; private set; } = string.Empty;
    public string? FatherPhone { get; private set; }
    public string? FatherOccupation { get; private set; }
    public string MotherName { get; private set; } = string.Empty;
    public string? MotherPhone { get; private set; }
    public string? MotherOccupation { get; private set; }
    public string? LocalGuardianName { get; private set; }
    public string? LocalGuardianPhone { get; private set; }
    public string? LocalGuardianRelation { get; private set; }

    // Flags
    public bool IsHostelResident { get; private set; }
    public bool IsTransportUser { get; private set; }
    public bool IsScholarshipHolder { get; private set; }

    // Navigation
    public IReadOnlyCollection<StudentDocument> Documents => _documents.AsReadOnly();

    public string FullName => $"{FirstName} {MiddleName ?? ""} {LastName}".Trim();

    private Student() { } // For EF Core

    public static Student Create(
        string firstName,
        string lastName,
        string email,
        string phoneNumber,
        DateOnly dateOfBirth,
        Gender gender,
        Guid departmentId,
        string programName,
        DateOnly admissionDate,
        AdmissionType admissionType,
        Category category)
    {
        var student = new Student
        {
            Id = Guid.NewGuid(),
            FirstName = firstName,
            LastName = lastName,
            Email = email,
            PhoneNumber = phoneNumber,
            DateOfBirth = dateOfBirth,
            Gender = gender,
            DepartmentId = departmentId,
            ProgramName = programName,
            AdmissionDate = admissionDate,
            AdmissionType = admissionType,
            Category = category,
            Status = StudentStatus.Active,
            EnrollmentNumber = $"STU-{DateTime.UtcNow.Year}-{Guid.NewGuid().ToString().Substring(0, 4).ToUpper()}"
        };

        student.AddDomainEvent(new StudentCreatedDomainEvent(
            student.Id,
            student.EnrollmentNumber,
            student.FullName,
            student.Email));

        return student;
    }

    public void SetEnrollmentNumber(string enrollmentNumber)
    {
        EnrollmentNumber = enrollmentNumber;
    }

    public void Update(
        string firstName, string lastName, string? middleName, string email, string phoneNumber, string? alternatePhone,
        DateOnly dateOfBirth, Gender gender, BloodGroup bloodGroup, Category category, string nationality,
        string? religion, string? motherTongue, string? aadhaarNumber, string? panNumber, Guid departmentId,
        string programName, DateOnly admissionDate, AdmissionType admissionType, int semester, string academicYear,
        string? section, string? rollNumber, string currentAddressLine1, string? currentAddressLine2, string currentCity,
        string currentState, string currentPincode, string currentCountry, bool isSameAsPermanent,
        string permanentAddressLine1, string? permanentAddressLine2, string permanentCity, string permanentState,
        string permanentPincode, string permanentCountry, string fatherName, string? fatherPhone, string? fatherOccupation,
        string motherName, string? motherPhone, string? motherOccupation, string? localGuardianName,
        string? localGuardianPhone, string? localGuardianRelation, bool isHostelResident, bool isTransportUser,
        bool isScholarshipHolder)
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
        Category = category;
        Nationality = nationality;
        Religion = religion;
        MotherTongue = motherTongue;
        AadhaarNumber = aadhaarNumber;
        PanNumber = panNumber;
        DepartmentId = departmentId;
        ProgramName = programName;
        AdmissionDate = admissionDate;
        AdmissionType = admissionType;
        Semester = semester;
        AcademicYear = academicYear;
        Section = section;
        RollNumber = rollNumber;
        CurrentAddressLine1 = currentAddressLine1;
        CurrentAddressLine2 = currentAddressLine2;
        CurrentCity = currentCity;
        CurrentState = currentState;
        CurrentPincode = currentPincode;
        CurrentCountry = currentCountry;
        IsSameAsPermanent = isSameAsPermanent;
        PermanentAddressLine1 = permanentAddressLine1;
        PermanentAddressLine2 = permanentAddressLine2;
        PermanentCity = permanentCity;
        PermanentState = permanentState;
        PermanentPincode = permanentPincode;
        PermanentCountry = permanentCountry;
        FatherName = fatherName;
        FatherPhone = fatherPhone;
        FatherOccupation = fatherOccupation;
        MotherName = motherName;
        MotherPhone = motherPhone;
        MotherOccupation = motherOccupation;
        LocalGuardianName = localGuardianName;
        LocalGuardianPhone = localGuardianPhone;
        LocalGuardianRelation = localGuardianRelation;
        IsHostelResident = isHostelResident;
        IsTransportUser = isTransportUser;
        IsScholarshipHolder = isScholarshipHolder;
    }

    public void UpdateAcademic(int semester, string academicYear, string? section, string? rollNumber, StudentStatus status)
    {
        Semester = semester;
        AcademicYear = academicYear;
        Section = section;
        RollNumber = rollNumber;
        ChangeStatus(status);
    }

    public void SetProfilePhoto(string url)
    {
        ProfilePhotoUrl = url;
    }

    public void AssignMasterHierarchy(Guid? collegeId, Guid? programId, Guid? semesterId, Guid? sectionId, Guid? batchId, Guid? academicYearId)
    {
        CollegeId = collegeId;
        ProgramId = programId;
        SemesterId = semesterId;
        SectionId = sectionId;
        BatchId = batchId;
        AcademicYearId = academicYearId;
    }

    public void UpdateCustomFields(string? customFieldsJson)
    {
        CustomFieldsJson = customFieldsJson;
    }

    public void Activate() => ChangeStatus(StudentStatus.Active);
    public void Deactivate() => ChangeStatus(StudentStatus.Inactive);
    public void Graduate() => ChangeStatus(StudentStatus.Graduated);
    public void Suspend() => ChangeStatus(StudentStatus.Suspended);

    private void ChangeStatus(StudentStatus newStatus)
    {
        if (Status == newStatus) return;
        var oldStatus = Status;
        Status = newStatus;
        AddDomainEvent(new StudentStatusChangedDomainEvent(Id, oldStatus, newStatus));
    }
}
