using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.ExportTCs;

public class ExportTCsQueryHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<ExportTCsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportTCsQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetAllForExportAsync(request.Params, cancellationToken);
        return Result<byte[]>.Success([]); // Dummy implementation for PDF/Excel generation
    }
}
