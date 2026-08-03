using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Entities.Departments;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.CreateCourseProgram;

public class CreateCourseProgramCommandHandler(
    ICourseProgramRepository programRepository,
    IDepartmentRepository departmentRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<CreateCourseProgramCommand, Result<CourseProgramDto>>
{
    public async Task<Result<CourseProgramDto>> Handle(CreateCourseProgramCommand request, CancellationToken cancellationToken)
    {
        var department = await departmentRepository.GetByIdAsync(request.Data.DepartmentId, cancellationToken);
        if (department == null)
        {
            return Result<CourseProgramDto>.Failure("Department not found.");
        }

        var program = CourseProgram.Create(
            request.Data.DepartmentId,
            request.Data.DepartmentName,
            request.Data.ProgramCode,
            request.Data.ProgramName,
            request.Data.DegreeLevel,
            request.Data.DurationYears,
            request.Data.TotalSemesters,
            request.Data.TotalCredits);

        await programRepository.AddAsync(program, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = mapper.Map<CourseProgramDto>(program);
        return Result<CourseProgramDto>.Success(dto);
    }
}
