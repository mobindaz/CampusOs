using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.UploadTeacherDocument;

public record UploadTeacherDocumentCommand(
    Guid TeacherId,
    string DocumentType,
    string DocumentName,
    string FileUrl,
    long FileSize,
    string MimeType
) : IRequest<Result<TeacherDocumentDto>>;
