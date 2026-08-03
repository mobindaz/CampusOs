using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.DeleteStudent;

public record DeleteStudentCommand(Guid Id) : IRequest<Result>;
