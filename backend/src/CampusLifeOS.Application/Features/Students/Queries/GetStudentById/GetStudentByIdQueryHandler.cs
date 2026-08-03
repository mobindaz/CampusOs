using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Exceptions;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Queries.GetStudentById;

public class GetStudentByIdQueryHandler : IRequestHandler<GetStudentByIdQuery, Result<StudentDetailDto>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IMapper _mapper;

    public GetStudentByIdQueryHandler(IStudentRepository studentRepository, IMapper mapper)
    {
        _studentRepository = studentRepository;
        _mapper = mapper;
    }

    public async Task<Result<StudentDetailDto>> Handle(GetStudentByIdQuery request, CancellationToken cancellationToken)
    {
        var student = await _studentRepository.GetByIdAsync(request.Id, cancellationToken, includeDocuments: true);
        if (student == null)
        {
            throw new NotFoundException(nameof(Student), request.Id);
        }

        var dto = _mapper.Map<StudentDetailDto>(student);

        if (!string.IsNullOrEmpty(dto.AadhaarNumber) && dto.AadhaarNumber.Length >= 4)
        {
            var last4 = dto.AadhaarNumber.Substring(dto.AadhaarNumber.Length - 4);
            dto = dto with { AadhaarNumber = $"XXXX-XXXX-{last4}" };
        }

        return Result<StudentDetailDto>.Success(dto);
    }
}
