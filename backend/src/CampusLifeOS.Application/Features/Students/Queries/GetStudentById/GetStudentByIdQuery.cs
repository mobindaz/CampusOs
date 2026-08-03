using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudentById;

public record GetStudentByIdQuery(Guid Id) : IRequest<Result<StudentDetailDto>>;
