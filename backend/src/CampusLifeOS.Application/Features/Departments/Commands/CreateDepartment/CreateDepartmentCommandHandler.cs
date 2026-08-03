using System.Threading;
using System.Threading.Tasks;
using AutoMapper;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Departments.DTOs;
using CampusLifeOS.Domain.Entities.Departments;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Departments.Commands.CreateDepartment;

public class CreateDepartmentCommandHandler(
    IDepartmentRepository departmentRepository,
    IUnitOfWork unitOfWork,
    IMapper mapper) : IRequestHandler<CreateDepartmentCommand, Result<DepartmentDto>>
{
    public async Task<Result<DepartmentDto>> Handle(CreateDepartmentCommand request, CancellationToken cancellationToken)
    {
        var existingDepartment = await departmentRepository.GetByCodeAsync(request.Data.Code, cancellationToken);
        if (existingDepartment != null)
        {
            return Result<DepartmentDto>.Failure($"Department with code {request.Data.Code} already exists.");
        }

        var department = Department.Create(
            request.Data.Code,
            request.Data.Name,
            request.Data.Description,
            request.Data.ContactEmail,
            request.Data.ContactPhone,
            request.Data.BuildingName,
            request.Data.RoomNumber,
            request.Data.HeadOfDepartmentId,
            request.Data.HeadOfDepartmentName);

        await departmentRepository.AddAsync(department, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = mapper.Map<DepartmentDto>(department);
        return Result<DepartmentDto>.Success(dto);
    }
}
