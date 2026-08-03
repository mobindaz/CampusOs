using System;
using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Students.DTOs;
using CampusLifeOS.Domain.Entities.Students;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Students.Commands.CreateStudent;

public class CreateStudentCommandHandler : IRequestHandler<CreateStudentCommand, Result<StudentDetailDto>>
{
    private readonly IStudentRepository _studentRepository;
    private readonly IUnitOfWork _unitOfWork;
    private readonly IMapper _mapper;

    public CreateStudentCommandHandler(
        IStudentRepository studentRepository,
        IUnitOfWork unitOfWork,
        IMapper mapper)
    {
        _studentRepository = studentRepository;
        _unitOfWork = unitOfWork;
        _mapper = mapper;
    }

    public async Task<Result<StudentDetailDto>> Handle(CreateStudentCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;

        if (await _studentRepository.ExistsWithEmailAsync(data.Email, cancellationToken))
        {
            return Result<StudentDetailDto>.Failure("Email already registered", "STU_001");
        }

        var student = Student.Create(
            data.FirstName,
            data.LastName,
            data.Email,
            data.PhoneNumber,
            data.DateOfBirth,
            data.Gender,
            data.DepartmentId,
            data.ProgramName,
            data.AdmissionDate,
            data.AdmissionType,
            data.Category);

        var enrollmentNumber = await _studentRepository.GetNextEnrollmentNumberAsync(DateTime.UtcNow.Year, cancellationToken);
        student.SetEnrollmentNumber(enrollmentNumber);

        student.Update(
            data.FirstName,
            data.LastName,
            data.MiddleName,
            data.Email,
            data.PhoneNumber,
            data.AlternatePhone,
            data.DateOfBirth,
            data.Gender,
            data.BloodGroup,
            data.Category,
            data.Nationality,
            data.Religion,
            data.MotherTongue,
            data.AadhaarNumber,
            data.PanNumber,
            data.DepartmentId,
            data.ProgramName,
            data.AdmissionDate,
            data.AdmissionType,
            data.Semester,
            data.AcademicYear,
            data.Section,
            data.RollNumber,
            data.CurrentAddressLine1,
            data.CurrentAddressLine2,
            data.CurrentCity,
            data.CurrentState,
            data.CurrentPincode,
            data.CurrentCountry,
            data.IsSameAsPermanent,
            data.PermanentAddressLine1,
            data.PermanentAddressLine2,
            data.PermanentCity,
            data.PermanentState,
            data.PermanentPincode,
            data.PermanentCountry,
            data.FatherName,
            data.FatherPhone,
            data.FatherOccupation,
            data.MotherName,
            data.MotherPhone,
            data.MotherOccupation,
            data.LocalGuardianName,
            data.LocalGuardianPhone,
            data.LocalGuardianRelation,
            data.IsHostelResident,
            data.IsTransportUser,
            data.IsScholarshipHolder);

        await _studentRepository.AddAsync(student, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = _mapper.Map<StudentDetailDto>(student);
        return Result<StudentDetailDto>.Success(dto);
    }
}
