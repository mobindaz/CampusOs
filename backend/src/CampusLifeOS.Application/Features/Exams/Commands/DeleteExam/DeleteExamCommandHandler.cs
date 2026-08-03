using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Exams.Commands.DeleteExam;

public class DeleteExamCommandHandler(IExamRepository examRepository, IUnitOfWork unitOfWork) : IRequestHandler<DeleteExamCommand, Result>
{
    public async Task<Result> Handle(DeleteExamCommand request, CancellationToken cancellationToken)
    {
        var deleted = await examRepository.SoftDeleteAsync(request.Id, cancellationToken);
        
        if (!deleted)
            return Result.Failure("Exam not found or could not be deleted");

        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
