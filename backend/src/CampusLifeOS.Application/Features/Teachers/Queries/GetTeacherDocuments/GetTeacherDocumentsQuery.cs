using System;
using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherDocuments;

public record GetTeacherDocumentsQuery(Guid TeacherId) : IRequest<Result<IReadOnlyList<TeacherDocumentDto>>>;
