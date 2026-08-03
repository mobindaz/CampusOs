using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.CreateTeacher;

public record CreateTeacherCommand(CreateTeacherDto Data) : IRequest<Result<TeacherDetailDto>>;
