using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.CreateCourseProgram;

public record CreateCourseProgramCommand(CreateProgramDto Data) : IRequest<Result<CourseProgramDto>>;
