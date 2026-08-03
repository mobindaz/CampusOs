using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeInvoices;

public class GetFeeInvoicesQueryHandler(IFeeInvoiceRepository repository) : IRequestHandler<GetFeeInvoicesQuery, Result<PaginatedList<FeeInvoiceDto>>>
{
    public async Task<Result<PaginatedList<FeeInvoiceDto>>> Handle(GetFeeInvoicesQuery request, CancellationToken cancellationToken)
    {
        var (items, totalCount) = await repository.GetAllAsync(request.Params, cancellationToken);

        var dtos = items.Select(e => new FeeInvoiceDto(
            e.Id, e.InvoiceNumber, e.StudentId, e.StudentEnrollmentNumber, e.StudentName, e.FeeStructureId, e.FeeType, e.FeeType.ToString(),
            e.AcademicYear, e.Semester, e.TotalAmount, e.DiscountAmount, e.NetAmount, e.PaidAmount, e.DueAmount, e.DueDate,
            e.Status, e.Status.ToString(), e.CreatedAt,
            e.Payments.Select(p => new FeePaymentDto(p.Id, p.ReceiptNumber, p.FeeInvoiceId, p.StudentId, p.StudentName, p.AmountPaid, p.PaymentDate, p.PaymentMethod, p.PaymentMethod.ToString(), p.TransactionReference, p.PaidByName, p.Remarks)).ToList()
        )).ToList();

        var paginatedList = new PaginatedList<FeeInvoiceDto>(dtos, totalCount, request.Params.PageNumber, request.Params.PageSize);
        return Result<PaginatedList<FeeInvoiceDto>>.Success(paginatedList);
    }
}
