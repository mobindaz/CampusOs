using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetStudentFeeSummary;

public class GetStudentFeeSummaryQueryHandler(IFeeInvoiceRepository repository) : IRequestHandler<GetStudentFeeSummaryQuery, Result<StudentFeeSummaryDto>>
{
    public async Task<Result<StudentFeeSummaryDto>> Handle(GetStudentFeeSummaryQuery request, CancellationToken cancellationToken)
    {
        var invoices = await repository.GetStudentLedgerAsync(request.StudentId, cancellationToken);

        if (!invoices.Any()) return Result<StudentFeeSummaryDto>.Failure("No fees found for this student.");

        var studentEnrollment = invoices.First().StudentEnrollmentNumber;
        var studentName = invoices.First().StudentName;

        var totalBilled = invoices.Sum(x => x.NetAmount);
        var totalPaid = invoices.Sum(x => x.PaidAmount);
        var totalPending = invoices.Sum(x => x.DueAmount);

        var dtos = invoices.Select(e => new FeeInvoiceDto(
            e.Id, e.InvoiceNumber, e.StudentId, e.StudentEnrollmentNumber, e.StudentName, e.FeeStructureId, e.FeeType, e.FeeType.ToString(),
            e.AcademicYear, e.Semester, e.TotalAmount, e.DiscountAmount, e.NetAmount, e.PaidAmount, e.DueAmount, e.DueDate,
            e.Status, e.Status.ToString(), e.CreatedAt,
            e.Payments.Select(p => new FeePaymentDto(p.Id, p.ReceiptNumber, p.FeeInvoiceId, p.StudentId, p.StudentName, p.AmountPaid, p.PaymentDate, p.PaymentMethod, p.PaymentMethod.ToString(), p.TransactionReference, p.PaidByName, p.Remarks)).ToList()
        )).ToList();

        var summary = new StudentFeeSummaryDto(request.StudentId, studentEnrollment, studentName, totalBilled, totalPaid, totalPending, dtos);

        return Result<StudentFeeSummaryDto>.Success(summary);
    }
}
