using System;

namespace CampusLifeOS.Application.DTOs;

public record ApplyForTcDto(
    Guid StudentId,
    string StudentName,
    string StudentEnrollmentNumber,
    string StudentEmail,
    string StudentDepartment,
    string StudentProgram,
    DateOnly AdmissionDate,
    DateOnly LastAttendanceDate,
    string ReasonForLeaving,
    Guid? WorkflowTemplateId
);
