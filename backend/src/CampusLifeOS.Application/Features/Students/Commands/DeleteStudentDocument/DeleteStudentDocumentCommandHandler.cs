using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Exceptions;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.DeleteStudentDocument;

public class DeleteStudentDocumentCommandHandler : IRequestHandler<DeleteStudentDocumentCommand, Result>
{
    private readonly IStudentDocumentRepository _documentRepository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteStudentDocumentCommandHandler(
        IStudentDocumentRepository documentRepository,
        IUnitOfWork unitOfWork)
    {
        _documentRepository = documentRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result> Handle(DeleteStudentDocumentCommand request, CancellationToken cancellationToken)
    {
        var document = await _documentRepository.GetByIdAsync(request.DocumentId, cancellationToken);
        if (document == null)
        {
            throw new NotFoundException(nameof(StudentDocument), request.DocumentId);
        }

        await _documentRepository.DeleteAsync(request.DocumentId, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        return Result.Success();
    }
}
