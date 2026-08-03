using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherById;

public record GetTeacherByIdQuery(Guid Id) : IRequest<Result<TeacherDetailDto>>;
