using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeInvoiceById;

public class GetFeeInvoiceByIdQueryHandler(IFeeInvoiceRepository repository) : IRequestHandler<GetFeeInvoiceByIdQuery, Result<FeeInvoiceDto>>
{
    public async Task<Result<FeeInvoiceDto>> Handle(GetFeeInvoiceByIdQuery request, CancellationToken cancellationToken)
    {
        var entity = await repository.GetByIdAsync(request.Id, cancellationToken, includePayments: true);
        if (entity == null) return Result<FeeInvoiceDto>.Failure("Invoice not found.");

        var dto = new FeeInvoiceDto(
            entity.Id, entity.InvoiceNumber, entity.StudentId, entity.StudentEnrollmentNumber, entity.StudentName, entity.FeeStructureId, entity.FeeType, entity.FeeType.ToString(),
            entity.AcademicYear, entity.Semester, entity.TotalAmount, entity.DiscountAmount, entity.NetAmount, entity.PaidAmount, entity.DueAmount, entity.DueDate,
            entity.Status, entity.Status.ToString(), entity.CreatedAt,
            entity.Payments.Select(p => new FeePaymentDto(p.Id, p.ReceiptNumber, p.FeeInvoiceId, p.StudentId, p.StudentName, p.AmountPaid, p.PaymentDate, p.PaymentMethod, p.PaymentMethod.ToString(), p.TransactionReference, p.PaidByName, p.Remarks)).ToList()
        );

        return Result<FeeInvoiceDto>.Success(dto);
    }
}
