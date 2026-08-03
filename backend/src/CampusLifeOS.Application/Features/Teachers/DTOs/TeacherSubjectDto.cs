using System;

namespace CampusLifeOS.Application.Features.Teachers.DTOs;

public record TeacherSubjectDto(
    Guid Id,
    Guid TeacherId,
    Guid SubjectId,
    string SubjectCode,
    string SubjectName,
    int Semester,
    string AcademicYear
);
