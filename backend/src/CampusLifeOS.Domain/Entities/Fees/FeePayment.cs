using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Fees;

public class FeePayment : AuditableEntity
{
    public string ReceiptNumber { get; private set; } = string.Empty;
    public Guid FeeInvoiceId { get; private set; }
    public FeeInvoice FeeInvoice { get; private set; } = null!;
    public Guid StudentId { get; private set; }
    public string StudentName { get; private set; } = string.Empty;
    public decimal AmountPaid { get; private set; }
    public DateTime PaymentDate { get; private set; }
    public PaymentMethod PaymentMethod { get; private set; }
    public string? TransactionReference { get; private set; }
    public string? PaidByName { get; private set; }
    public string? Remarks { get; private set; }

    private FeePayment() { } // EF Core

    public static FeePayment Create(string receiptNumber, Guid feeInvoiceId, Guid studentId, string studentName, decimal amountPaid, DateTime paymentDate, PaymentMethod paymentMethod, string? transactionReference = null, string? paidByName = null, string? remarks = null)
    {
        return new FeePayment
        {
            Id = Guid.NewGuid(),
            ReceiptNumber = receiptNumber,
            FeeInvoiceId = feeInvoiceId,
            StudentId = studentId,
            StudentName = studentName,
            AmountPaid = amountPaid,
            PaymentDate = paymentDate,
            PaymentMethod = paymentMethod,
            TransactionReference = transactionReference,
            PaidByName = paidByName,
            Remarks = remarks
        };
    }
}
