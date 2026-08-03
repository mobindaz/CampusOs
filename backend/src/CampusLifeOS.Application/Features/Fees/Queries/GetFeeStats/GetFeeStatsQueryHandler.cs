using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeStats;

public class GetFeeStatsQueryHandler(IFeePaymentRepository repository) : IRequestHandler<GetFeeStatsQuery, Result<FeeStatsDto>>
{
    public async Task<Result<FeeStatsDto>> Handle(GetFeeStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await repository.GetStatsAsync(cancellationToken);
        
        var dto = new FeeStatsDto(
            stats.TotalBilledAmount, 
            stats.TotalCollectedAmount, 
            stats.TotalPendingAmount, 
            stats.TotalOverdueAmount, 
            stats.PaymentMethodBreakdown, 
            stats.FeeTypeBreakdown
        );
        
        return Result<FeeStatsDto>.Success(dto);
    }
}
