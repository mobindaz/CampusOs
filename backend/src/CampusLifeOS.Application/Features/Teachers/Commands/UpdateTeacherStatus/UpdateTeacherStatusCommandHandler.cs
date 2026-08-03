using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.UpdateTeacherStatus;

public class UpdateTeacherStatusCommandHandler(
    ITeacherRepository teacherRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<UpdateTeacherStatusCommand, Result<TeacherDetailDto>>
{
    public async Task<Result<TeacherDetailDto>> Handle(UpdateTeacherStatusCommand request, CancellationToken cancellationToken)
    {
        var teacher = await teacherRepository.GetByIdAsync(request.Id, cancellationToken);
        
        if (teacher == null)
        {
            return Result<TeacherDetailDto>.Failure("Teacher not found", "TCH_404");
        }

        teacher.UpdateDesignationAndStatus(teacher.Designation, request.Status);

        await teacherRepository.UpdateAsync(teacher, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<TeacherDetailDto>.Success(mapper.Map<TeacherDetailDto>(teacher));
    }
}
