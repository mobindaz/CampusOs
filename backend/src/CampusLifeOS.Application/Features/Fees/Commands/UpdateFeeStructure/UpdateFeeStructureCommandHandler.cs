using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.UpdateFeeStructure;

public class UpdateFeeStructureCommandHandler(IFeeStructureRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<UpdateFeeStructureCommand, Result<FeeStructureDto>>
{
    public async Task<Result<FeeStructureDto>> Handle(UpdateFeeStructureCommand request, CancellationToken cancellationToken)
    {
        var entity = await repository.GetByIdAsync(request.Id, cancellationToken);
        if (entity == null) return Result<FeeStructureDto>.Failure("FeeStructure not found");

        var data = request.Data;
        entity.Update(data.Name, data.AcademicYear, data.DepartmentId, data.DepartmentName, data.Semester, data.FeeType, data.Amount, data.DueDate, data.LateFeePerDay);
        
        await repository.UpdateAsync(entity, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new FeeStructureDto(entity.Id, entity.Name, entity.AcademicYear, entity.DepartmentId, entity.DepartmentName, entity.Semester, entity.FeeType, entity.FeeType.ToString(), entity.Amount, entity.DueDate, entity.LateFeePerDay);
        
        return Result<FeeStructureDto>.Success(dto);
    }
}
