using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Queries.GetTeacherById;

public class GetTeacherByIdQueryHandler(
    ITeacherRepository teacherRepository,
    IMapper mapper) : IRequestHandler<GetTeacherByIdQuery, Result<TeacherDetailDto>>
{
    public async Task<Result<TeacherDetailDto>> Handle(GetTeacherByIdQuery request, CancellationToken cancellationToken)
    {
        var teacher = await teacherRepository.GetByIdAsync(request.Id, cancellationToken, true);
        if (teacher == null)
        {
            return Result<TeacherDetailDto>.Failure("Teacher not found", "TCH_404");
        }

        var dto = mapper.Map<TeacherDetailDto>(teacher);
        
        if (!string.IsNullOrEmpty(dto.AadhaarNumber) && dto.AadhaarNumber.Length == 12)
        {
            var masked = $"XXXX-XXXX-{dto.AadhaarNumber.Substring(8)}";
            dto = dto with { AadhaarNumber = masked };
        }

        return Result<TeacherDetailDto>.Success(dto);
    }
}
