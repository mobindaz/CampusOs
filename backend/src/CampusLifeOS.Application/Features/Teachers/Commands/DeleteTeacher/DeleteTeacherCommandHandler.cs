using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.DeleteTeacher;

public class DeleteTeacherCommandHandler(
    ITeacherRepository teacherRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<DeleteTeacherCommand, Result>
{
    public async Task<Result> Handle(DeleteTeacherCommand request, CancellationToken cancellationToken)
    {
        var success = await teacherRepository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!success)
        {
            return Result.Failure("Teacher not found or already deleted", "TCH_404");
        }
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
