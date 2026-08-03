using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.DeleteTeacherDocument;

public class DeleteTeacherDocumentCommandHandler(
    ITeacherDocumentRepository documentRepository,
    IUnitOfWork unitOfWork) : IRequestHandler<DeleteTeacherDocumentCommand, Result>
{
    public async Task<Result> Handle(DeleteTeacherDocumentCommand request, CancellationToken cancellationToken)
    {
        var success = await documentRepository.DeleteAsync(request.DocumentId, cancellationToken);
        if (!success)
        {
            return Result.Failure("Document not found", "TCH_DOC_404");
        }
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
