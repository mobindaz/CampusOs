using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.CreateStudent;

public record CreateStudentCommand(CreateStudentDto Data) : IRequest<Result<StudentDetailDto>>;
