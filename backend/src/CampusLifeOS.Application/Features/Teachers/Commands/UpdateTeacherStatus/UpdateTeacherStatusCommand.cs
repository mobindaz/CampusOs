using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Enumerations;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.UpdateTeacherStatus;

public record UpdateTeacherStatusCommand(Guid Id, TeacherStatus Status) : IRequest<Result<TeacherDetailDto>>;
