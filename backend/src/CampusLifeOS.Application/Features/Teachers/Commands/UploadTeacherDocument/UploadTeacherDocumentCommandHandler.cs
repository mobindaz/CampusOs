using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Entities.Teachers;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.UploadTeacherDocument;

public class UploadTeacherDocumentCommandHandler(
    ITeacherRepository teacherRepository,
    ITeacherDocumentRepository documentRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<UploadTeacherDocumentCommand, Result<TeacherDocumentDto>>
{
    public async Task<Result<TeacherDocumentDto>> Handle(UploadTeacherDocumentCommand request, CancellationToken cancellationToken)
    {
        var teacher = await teacherRepository.GetByIdAsync(request.TeacherId, cancellationToken);
        
        if (teacher == null)
        {
            return Result<TeacherDocumentDto>.Failure("Teacher not found", "TCH_404");
        }

        var document = TeacherDocument.Create(
            request.TeacherId,
            request.DocumentType,
            request.DocumentName,
            request.FileUrl,
            request.FileSize,
            request.MimeType);

        await documentRepository.AddAsync(document, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<TeacherDocumentDto>.Success(mapper.Map<TeacherDocumentDto>(document));
    }
}
