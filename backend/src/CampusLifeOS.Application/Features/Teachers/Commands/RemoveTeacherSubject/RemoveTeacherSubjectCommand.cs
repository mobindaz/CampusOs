using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.RemoveTeacherSubject;

public record RemoveTeacherSubjectCommand(Guid TeacherId, Guid SubjectId) : IRequest<Result>;
