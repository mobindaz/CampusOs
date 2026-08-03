using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.UpdateStudentStatus;

public record UpdateStudentStatusCommand(Guid Id, StudentStatus NewStatus) : IRequest<Result<StudentDetailDto>>;
