using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.ExportFeeInvoices;

public class ExportFeeInvoicesQueryHandler(IFeeInvoiceRepository repository) : IRequestHandler<ExportFeeInvoicesQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportFeeInvoicesQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetAllForExportAsync(request.Params, cancellationToken);
        
        // Simulating export (in reality, this would use EPPlus, ClosedXML, or iText)
        var dummyBytes = Array.Empty<byte>(); 
        return Result<byte[]>.Success(dummyBytes);
    }
}
