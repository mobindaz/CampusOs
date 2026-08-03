using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.CreateFeeStructure;

public class CreateFeeStructureCommandHandler(IFeeStructureRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<CreateFeeStructureCommand, Result<FeeStructureDto>>
{
    public async Task<Result<FeeStructureDto>> Handle(CreateFeeStructureCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;
        var entity = FeeStructure.Create(data.Name, data.AcademicYear, data.DepartmentId, data.DepartmentName, data.Semester, data.FeeType, data.Amount, data.DueDate, data.LateFeePerDay);
        
        await repository.AddAsync(entity, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new FeeStructureDto(entity.Id, entity.Name, entity.AcademicYear, entity.DepartmentId, entity.DepartmentName, entity.Semester, entity.FeeType, entity.FeeType.ToString(), entity.Amount, entity.DueDate, entity.LateFeePerDay);
        
        return Result<FeeStructureDto>.Success(dto);
    }
}
