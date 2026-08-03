using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.RecordFeePayment;

public class RecordFeePaymentCommandHandler(IFeeInvoiceRepository invoiceRepository, IFeePaymentRepository paymentRepository, IUnitOfWork unitOfWork) : IRequestHandler<RecordFeePaymentCommand, Result<FeePaymentDto>>
{
    public async Task<Result<FeePaymentDto>> Handle(RecordFeePaymentCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;
        var invoice = await invoiceRepository.GetByIdAsync(data.FeeInvoiceId, cancellationToken);
        
        if (invoice == null) return Result<FeePaymentDto>.Failure("Invoice not found.");
        if (data.AmountPaid > invoice.DueAmount) return Result<FeePaymentDto>.Failure("Payment amount exceeds due amount.");

        var receiptNumber = await paymentRepository.GetNextReceiptNumberAsync(DateTime.UtcNow.Year, cancellationToken);
        var payment = FeePayment.Create(receiptNumber, invoice.Id, invoice.StudentId, invoice.StudentName, data.AmountPaid, data.PaymentDate, data.PaymentMethod, data.TransactionReference, data.PaidByName, data.Remarks);

        invoice.RecordPayment(data.AmountPaid);

        await paymentRepository.AddAsync(payment, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new FeePaymentDto(payment.Id, payment.ReceiptNumber, payment.FeeInvoiceId, payment.StudentId, payment.StudentName, payment.AmountPaid, payment.PaymentDate, payment.PaymentMethod, payment.PaymentMethod.ToString(), payment.TransactionReference, payment.PaidByName, payment.Remarks);
        
        return Result<FeePaymentDto>.Success(dto);
    }
}
