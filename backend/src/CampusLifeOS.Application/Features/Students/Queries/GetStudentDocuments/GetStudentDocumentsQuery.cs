using System;
using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudentDocuments;

public record GetStudentDocumentsQuery(Guid StudentId) : IRequest<Result<IReadOnlyList<StudentDocumentDto>>>;
