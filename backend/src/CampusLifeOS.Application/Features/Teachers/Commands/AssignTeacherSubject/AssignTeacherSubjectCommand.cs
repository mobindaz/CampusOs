using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.AssignTeacherSubject;

public record AssignTeacherSubjectCommand(
    Guid TeacherId,
    Guid SubjectId,
    string SubjectCode,
    string SubjectName,
    int Semester,
    string AcademicYear
) : IRequest<Result<TeacherSubjectDto>>;
