using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Queries.GetCoursePrograms;

public record GetCourseProgramsQuery(ProgramSearchParams Parameters) : IRequest<Result<PaginatedList<CourseProgramDto>>>;
