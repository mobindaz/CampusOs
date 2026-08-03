using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.RemoveTeacherSubject;

public class RemoveTeacherSubjectCommandHandler(
    ITeacherRepository teacherRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<RemoveTeacherSubjectCommand, Result>
{
    public async Task<Result> Handle(RemoveTeacherSubjectCommand request, CancellationToken cancellationToken)
    {
        var teacher = await teacherRepository.GetByIdAsync(request.TeacherId, cancellationToken, true);
        
        if (teacher == null)
        {
            return Result.Failure("Teacher not found", "TCH_404");
        }

        var subject = teacher.Subjects.FirstOrDefault(s => s.SubjectId == request.SubjectId);
        if (subject == null)
        {
            return Result.Failure("Subject assignment not found", "TCH_SUB_404");
        }

        teacher.Subjects.Remove(subject);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result.Success();
    }
}
