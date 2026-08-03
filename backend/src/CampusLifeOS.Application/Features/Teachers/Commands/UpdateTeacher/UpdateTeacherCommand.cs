using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.UpdateTeacher;

public record UpdateTeacherCommand(Guid Id, UpdateTeacherDto Data) : IRequest<Result<TeacherDetailDto>>;
