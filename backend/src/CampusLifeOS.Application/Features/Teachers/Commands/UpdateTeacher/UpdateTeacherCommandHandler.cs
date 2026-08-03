using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Teachers.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Teachers.Commands.UpdateTeacher;

public class UpdateTeacherCommandHandler(
    ITeacherRepository teacherRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<UpdateTeacherCommand, Result<TeacherDetailDto>>
{
    public async Task<Result<TeacherDetailDto>> Handle(UpdateTeacherCommand request, CancellationToken cancellationToken)
    {
        var teacher = await teacherRepository.GetByIdAsync(request.Id, cancellationToken);
        
        if (teacher == null)
        {
            return Result<TeacherDetailDto>.Failure("Teacher not found", "TCH_404");
        }

        if (await teacherRepository.ExistsWithEmailAsync(request.Data.Email, cancellationToken, request.Id))
        {
            return Result<TeacherDetailDto>.Failure("Email already registered to another teacher", "TCH_002");
        }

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

        await teacherRepository.UpdateAsync(teacher, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        return Result<TeacherDetailDto>.Success(mapper.Map<TeacherDetailDto>(teacher));
    }
}
