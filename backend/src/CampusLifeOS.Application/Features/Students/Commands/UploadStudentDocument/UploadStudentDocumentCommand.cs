using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.UploadStudentDocument;

public record UploadStudentDocumentCommand(
    Guid StudentId,
    string DocumentType,
    string DocumentName,
    string FileUrl,
    long FileSize,
    string MimeType) : IRequest<Result<StudentDocumentDto>>;
