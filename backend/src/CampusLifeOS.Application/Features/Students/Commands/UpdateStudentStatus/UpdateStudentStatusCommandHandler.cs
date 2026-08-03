using System;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Exceptions;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.UpdateStudentStatus;

public class UpdateStudentStatusCommandHandler : IRequestHandler<UpdateStudentStatusCommand, Result<StudentDetailDto>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateStudentStatusCommandHandler(
        IStudentRepository studentRepository,
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _studentRepository = studentRepository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<StudentDetailDto>> Handle(UpdateStudentStatusCommand request, CancellationToken cancellationToken)
    {
        var student = await _studentRepository.GetByIdAsync(request.Id, cancellationToken);
        if (student == null)
        {
            throw new NotFoundException(nameof(Student), request.Id);
        }

        switch (request.NewStatus)
        {
            case StudentStatus.Active:
                student.Activate();
                break;
            case StudentStatus.Inactive:
                student.Deactivate();
                break;
            case StudentStatus.Graduated:
                student.Graduate();
                break;
            case StudentStatus.Suspended:
                student.Suspend();
                break;
            default:
                student.UpdateAcademic(student.Semester, student.AcademicYear, student.Section, student.RollNumber, request.NewStatus);
                break;
        }

        await _studentRepository.UpdateAsync(student, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = _mapper.Map<StudentDetailDto>(student);
        return Result<StudentDetailDto>.Success(dto);
    }
}
