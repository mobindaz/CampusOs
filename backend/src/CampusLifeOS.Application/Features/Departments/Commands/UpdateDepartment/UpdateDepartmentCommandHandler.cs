using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.UpdateDepartment;

public class UpdateDepartmentCommandHandler(
    IDepartmentRepository departmentRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<UpdateDepartmentCommand, Result<DepartmentDto>>
{
    public async Task<Result<DepartmentDto>> Handle(UpdateDepartmentCommand request, CancellationToken cancellationToken)
    {
        var department = await departmentRepository.GetByIdAsync(request.Id, cancellationToken);
        if (department == null)
        {
            return Result<DepartmentDto>.Failure("Department not found.");
        }

        if (department.Code != request.Data.Code)
        {
            var existingWithCode = await departmentRepository.GetByCodeAsync(request.Data.Code, cancellationToken);
            if (existingWithCode != null && existingWithCode.Id != request.Id)
            {
                return Result<DepartmentDto>.Failure($"Department with code {request.Data.Code} already exists.");
            }
        }

        department.Update(
            request.Data.Code,
            request.Data.Name,
            request.Data.Description,
            request.Data.ContactEmail,
            request.Data.ContactPhone,
            request.Data.BuildingName,
            request.Data.RoomNumber,
            request.Data.Status);
            
        department.UpdateHOD(request.Data.HeadOfDepartmentId, request.Data.HeadOfDepartmentName);

        await departmentRepository.UpdateAsync(department, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = mapper.Map<DepartmentDto>(department);
        return Result<DepartmentDto>.Success(dto);
    }
}
