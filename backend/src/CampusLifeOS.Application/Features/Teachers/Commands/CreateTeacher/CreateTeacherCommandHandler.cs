using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Entities.Teachers;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System;

namespace CampusLifeOS.Application.Features.Teachers.Commands.CreateTeacher;

public class CreateTeacherCommandHandler(
    ITeacherRepository teacherRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<CreateTeacherCommand, Result<TeacherDetailDto>>
{
    public async Task<Result<TeacherDetailDto>> Handle(CreateTeacherCommand request, CancellationToken cancellationToken)
    {
        if (await teacherRepository.ExistsWithEmailAsync(request.Data.Email, cancellationToken))
        {
            return Result<TeacherDetailDto>.Failure("Email already registered", "TCH_001");
        }

        var teacher = Teacher.Create(
            request.Data.FirstName,
            request.Data.LastName,
            request.Data.Email,
            request.Data.PhoneNumber,
            request.Data.DateOfBirth,
            request.Data.Gender,
            request.Data.Qualification,
            request.Data.Designation,
            request.Data.DepartmentId,
            request.Data.DepartmentName,
            request.Data.JoiningDate,
            request.Data.EmploymentType);

        var employeeCode = await teacherRepository.GetNextEmployeeCodeAsync(DateTime.UtcNow.Year, cancellationToken);
        teacher.SetEmployeeCode(employeeCode);

        teacher.Update(
            request.Data.FirstName,
            request.Data.LastName,
            request.Data.MiddleName,
            request.Data.Email,
            request.Data.PhoneNumber,
            request.Data.AlternatePhone,
            request.Data.DateOfBirth,
            request.Data.Gender,
            request.Data.BloodGroup,
            request.Data.AadhaarNumber,
            request.Data.PanNumber,
            request.Data.Qualification,
            request.Data.Specialization,
            request.Data.ExperienceYears,
            request.Data.Salary,
            request.Data.OfficeRoomNumber,
            request.Data.BiometricId,
            request.Data.CurrentAddressLine1,
            request.Data.CurrentAddressLine2,
            request.Data.CurrentCity,
            request.Data.CurrentState,
            request.Data.CurrentPincode,
            request.Data.CurrentCountry,
            request.Data.PermanentAddressLine1,
            request.Data.PermanentAddressLine2,
            request.Data.PermanentCity,
            request.Data.PermanentState,
            request.Data.PermanentPincode,
            request.Data.PermanentCountry,
            request.Data.IsSameAsPermanent,
            request.Data.EmergencyContactName,
            request.Data.EmergencyContactPhone,
            request.Data.EmergencyContactRelation);

        await teacherRepository.AddAsync(teacher, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<TeacherDetailDto>.Success(mapper.Map<TeacherDetailDto>(teacher));
    }
}
