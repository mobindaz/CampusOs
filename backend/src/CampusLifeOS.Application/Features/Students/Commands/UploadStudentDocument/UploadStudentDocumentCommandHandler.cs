using System;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Exceptions;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.UploadStudentDocument;

public class UploadStudentDocumentCommandHandler : IRequestHandler<UploadStudentDocumentCommand, Result<StudentDocumentDto>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IStudentDocumentRepository _documentRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UploadStudentDocumentCommandHandler(
        IStudentRepository studentRepository,
        IStudentDocumentRepository documentRepository,
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _studentRepository = studentRepository;
        _documentRepository = documentRepository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<StudentDocumentDto>> Handle(UploadStudentDocumentCommand request, CancellationToken cancellationToken)
    {
        var student = await _studentRepository.GetByIdAsync(request.StudentId, cancellationToken);
        if (student == null)
        {
            throw new NotFoundException(nameof(Student), request.StudentId);
        }

        var document = StudentDocument.Create(
            request.StudentId,
            request.DocumentType,
            request.DocumentName,
            request.FileUrl,
            request.FileSize,
            request.MimeType);

        await _documentRepository.AddAsync(document, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = _mapper.Map<StudentDocumentDto>(document);
        return Result<StudentDocumentDto>.Success(dto);
    }
}
