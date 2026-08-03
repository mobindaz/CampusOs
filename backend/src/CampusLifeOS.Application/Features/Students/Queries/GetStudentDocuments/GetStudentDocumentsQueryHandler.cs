using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Exceptions;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudentDocuments;

public class GetStudentDocumentsQueryHandler : IRequestHandler<GetStudentDocumentsQuery, Result<IReadOnlyList<StudentDocumentDto>>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IStudentDocumentRepository _documentRepository;
    private readonly IMapper _mapper;

    public GetStudentDocumentsQueryHandler(
        IStudentRepository studentRepository,
        IStudentDocumentRepository documentRepository,
        IMapper mapper)
    {
        _studentRepository = studentRepository;
        _documentRepository = documentRepository;
        _mapper = mapper;
    }

    public async Task<Result<IReadOnlyList<StudentDocumentDto>>> Handle(GetStudentDocumentsQuery request, CancellationToken cancellationToken)
    {
        var student = await _studentRepository.GetByIdAsync(request.StudentId, cancellationToken);
        if (student == null)
        {
            throw new NotFoundException(nameof(Student), request.StudentId);
        }

        var documents = await _documentRepository.GetByStudentIdAsync(request.StudentId, cancellationToken);
        var dtos = _mapper.Map<List<StudentDocumentDto>>(documents);

        return Result<IReadOnlyList<StudentDocumentDto>>.Success(dtos);
    }
}
