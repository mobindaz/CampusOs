using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.UpdateCourseProgram;

public record UpdateCourseProgramCommand(Guid Id, UpdateProgramDto Data) : IRequest<Result<CourseProgramDto>>;
