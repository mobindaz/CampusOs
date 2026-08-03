using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.UpdateCourseProgram;

public class UpdateCourseProgramCommandHandler(
    ICourseProgramRepository programRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<UpdateCourseProgramCommand, Result<CourseProgramDto>>
{
    public async Task<Result<CourseProgramDto>> Handle(UpdateCourseProgramCommand request, CancellationToken cancellationToken)
    {
        var program = await programRepository.GetByIdAsync(request.Id, cancellationToken);
        if (program == null)
        {
            return Result<CourseProgramDto>.Failure("Program not found.");
        }

        program.Update(
            request.Data.ProgramName,
            request.Data.DegreeLevel,
            request.Data.DurationYears,
            request.Data.TotalSemesters,
            request.Data.TotalCredits,
            request.Data.Status);

        await programRepository.UpdateAsync(program, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = mapper.Map<CourseProgramDto>(program);
        return Result<CourseProgramDto>.Success(dto);
    }
}
