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

namespace CampusLifeOS.Application.Features.Students.Commands.UpdateStudent;

public class UpdateStudentCommandHandler : IRequestHandler<UpdateStudentCommand, Result<StudentDetailDto>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public UpdateStudentCommandHandler(
        IStudentRepository studentRepository,
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _studentRepository = studentRepository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<StudentDetailDto>> Handle(UpdateStudentCommand request, CancellationToken cancellationToken)
    {
        var student = await _studentRepository.GetByIdAsync(request.Id, cancellationToken, includeDocuments: true);
        if (student == null)
        {
            throw new NotFoundException(nameof(Student), request.Id);
        }

        var data = request.Data;

        if (data.Email != null && data.Email != student.Email)
        {
            if (await _studentRepository.ExistsWithEmailAsync(data.Email, cancellationToken, request.Id))
            {
                return Result<StudentDetailDto>.Failure("STU_001", "Email already registered by another student");
            }
        }

        student.Update(
            data.FirstName ?? student.FirstName,
            data.LastName ?? student.LastName,
            data.MiddleName ?? student.MiddleName,
            data.Email ?? student.Email,
            data.PhoneNumber ?? student.PhoneNumber,
            data.AlternatePhone ?? student.AlternatePhone,
            data.DateOfBirth ?? student.DateOfBirth,
            data.Gender ?? student.Gender,
            data.BloodGroup ?? student.BloodGroup,
            data.Category ?? student.Category,
            data.Nationality ?? student.Nationality,
            data.Religion ?? student.Religion,
            data.MotherTongue ?? student.MotherTongue,
            data.AadhaarNumber ?? student.AadhaarNumber,
            data.PanNumber ?? student.PanNumber,
            data.DepartmentId ?? student.DepartmentId,
            data.ProgramName ?? student.ProgramName,
            data.AdmissionDate ?? student.AdmissionDate,
            data.AdmissionType ?? student.AdmissionType,
            data.Semester ?? student.Semester,
            data.AcademicYear ?? student.AcademicYear,
            data.Section ?? student.Section,
            data.RollNumber ?? student.RollNumber,
            data.CurrentAddressLine1 ?? student.CurrentAddressLine1,
            data.CurrentAddressLine2 ?? student.CurrentAddressLine2,
            data.CurrentCity ?? student.CurrentCity,
            data.CurrentState ?? student.CurrentState,
            data.CurrentPincode ?? student.CurrentPincode,
            data.CurrentCountry ?? student.CurrentCountry,
            data.IsSameAsPermanent ?? student.IsSameAsPermanent,
            data.PermanentAddressLine1 ?? student.PermanentAddressLine1,
            data.PermanentAddressLine2 ?? student.PermanentAddressLine2,
            data.PermanentCity ?? student.PermanentCity,
            data.PermanentState ?? student.PermanentState,
            data.PermanentPincode ?? student.PermanentPincode,
            data.PermanentCountry ?? student.PermanentCountry,
            data.FatherName ?? student.FatherName,
            data.FatherPhone ?? student.FatherPhone,
            data.FatherOccupation ?? student.FatherOccupation,
            data.MotherName ?? student.MotherName,
            data.MotherPhone ?? student.MotherPhone,
            data.MotherOccupation ?? student.MotherOccupation,
            data.LocalGuardianName ?? student.LocalGuardianName,
            data.LocalGuardianPhone ?? student.LocalGuardianPhone,
            data.LocalGuardianRelation ?? student.LocalGuardianRelation,
            data.IsHostelResident ?? student.IsHostelResident,
            data.IsTransportUser ?? student.IsTransportUser,
            data.IsScholarshipHolder ?? student.IsScholarshipHolder);

        await _studentRepository.UpdateAsync(student, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = _mapper.Map<StudentDetailDto>(student);
        return Result<StudentDetailDto>.Success(dto);
    }
}
