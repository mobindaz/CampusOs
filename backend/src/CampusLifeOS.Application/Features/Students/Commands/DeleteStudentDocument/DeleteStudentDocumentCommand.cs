using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.DeleteStudentDocument;

public record DeleteStudentDocumentCommand(Guid DocumentId) : IRequest<Result>;
