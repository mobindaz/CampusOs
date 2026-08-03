using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.UpdateStudent;

public record UpdateStudentCommand(Guid Id, UpdateStudentDto Data) : IRequest<Result<StudentDetailDto>>;
