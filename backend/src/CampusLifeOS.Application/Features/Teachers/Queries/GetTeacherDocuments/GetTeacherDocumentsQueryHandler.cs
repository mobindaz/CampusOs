using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherDocuments;

public class GetTeacherDocumentsQueryHandler(
    ITeacherDocumentRepository documentRepository,
    IMapper mapper) : IRequestHandler<GetTeacherDocumentsQuery, Result<IReadOnlyList<TeacherDocumentDto>>>
{
    public async Task<Result<IReadOnlyList<TeacherDocumentDto>>> Handle(GetTeacherDocumentsQuery request, CancellationToken cancellationToken)
    {
        var documents = await documentRepository.GetByTeacherIdAsync(request.TeacherId, cancellationToken);
        var dtos = mapper.Map<IReadOnlyList<TeacherDocumentDto>>(documents);
        return Result<IReadOnlyList<TeacherDocumentDto>>.Success(dtos);
    }
}
