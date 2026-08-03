using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeStructures;

public class GetFeeStructuresQueryHandler(IFeeStructureRepository repository) : IRequestHandler<GetFeeStructuresQuery, Result<IReadOnlyList<FeeStructureDto>>>
{
    public async Task<Result<IReadOnlyList<FeeStructureDto>>> Handle(GetFeeStructuresQuery request, CancellationToken cancellationToken)
    {
        var entities = await repository.GetAllAsync(cancellationToken);
        
        var dtos = entities.Select(e => new FeeStructureDto(
            e.Id, e.Name, e.AcademicYear, e.DepartmentId, e.DepartmentName, e.Semester, e.FeeType, e.FeeType.ToString(), e.Amount, e.DueDate, e.LateFeePerDay
        )).ToList();
        
        return Result<IReadOnlyList<FeeStructureDto>>.Success(dtos);
    }
}
