using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.DeleteTeacherDocument;

public record DeleteTeacherDocumentCommand(Guid DocumentId) : IRequest<Result>;
