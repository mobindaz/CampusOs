using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Entities.Teachers;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.AssignTeacherSubject;

public class AssignTeacherSubjectCommandHandler(
    ITeacherRepository teacherRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<AssignTeacherSubjectCommand, Result<TeacherSubjectDto>>
{
    public async Task<Result<TeacherSubjectDto>> Handle(AssignTeacherSubjectCommand request, CancellationToken cancellationToken)
    {
        var teacher = await teacherRepository.GetByIdAsync(request.TeacherId, cancellationToken, true);
        
        if (teacher == null)
        {
            return Result<TeacherSubjectDto>.Failure("Teacher not found", "TCH_404");
        }

        if (teacher.Subjects.Any(s => s.SubjectId == request.SubjectId && s.AcademicYear == request.AcademicYear))
        {
            return Result<TeacherSubjectDto>.Failure("Subject already assigned to this teacher for the academic year", "TCH_SUB_001");
        }

        var teacherSubject = TeacherSubject.Create(
            request.TeacherId,
            request.SubjectId,
            request.SubjectCode,
            request.SubjectName,
            request.Semester,
            request.AcademicYear);

        teacher.Subjects.Add(teacherSubject);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<TeacherSubjectDto>.Success(mapper.Map<TeacherSubjectDto>(teacherSubject));
    }
}
