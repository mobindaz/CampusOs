using System;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Exams.DTOs;

public record BulkEnterMarksDto(
    Guid ExamId,
    List<StudentMarkItemDto> Students
);
