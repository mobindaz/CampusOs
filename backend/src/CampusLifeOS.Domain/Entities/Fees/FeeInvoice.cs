using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Fees;

public class FeeInvoice : AuditableEntity
{
    public string InvoiceNumber { get; private set; } = string.Empty;
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string StudentName { get; private set; } = string.Empty;
    public Guid? FeeStructureId { get; private set; }
    public FeeType FeeType { get; private set; }
    public string AcademicYear { get; private set; } = string.Empty;
    public int Semester { get; private set; }
    public Guid DepartmentId { get; private set; }
    public string FeeCategoryName { get; private set; } = "Tuition Fee";
    public decimal TotalAmount { get; private set; }
    public decimal DiscountAmount { get; private set; }
    public decimal ScholarshipAmount { get; private set; }
    public decimal NetAmount { get; private set; }
    public decimal PaidAmount { get; private set; }
    public decimal DueAmount { get; private set; }
    public DateOnly DueDate { get; private set; }
    public PaymentStatus Status { get; private set; }
    public string? OnlineGatewayRef { get; private set; }
    public string? ReceiptPdfUrl { get; private set; }

    private readonly List<FeePayment> _payments = new();
    public IReadOnlyCollection<FeePayment> Payments => _payments.AsReadOnly();

    private FeeInvoice() { } // EF Core

    public static FeeInvoice Create(string invoiceNumber, Guid studentId, string studentEnrollmentNumber, string studentName, Guid? feeStructureId, FeeType feeType, string academicYear, int semester, decimal totalAmount, decimal discountAmount, DateOnly dueDate)
    {
        var netAmount = totalAmount - discountAmount;
        var invoice = new FeeInvoice
        {
            Id = Guid.NewGuid(),
            InvoiceNumber = invoiceNumber,
            StudentId = studentId,
            StudentEnrollmentNumber = studentEnrollmentNumber,
            StudentName = studentName,
            FeeStructureId = feeStructureId,
            FeeType = feeType,
            AcademicYear = academicYear,
            Semester = semester,
            TotalAmount = totalAmount,
            DiscountAmount = discountAmount,
            NetAmount = netAmount,
            PaidAmount = 0,
            DueAmount = netAmount,
            DueDate = dueDate,
            Status = PaymentStatus.Pending
        };

        return invoice;
    }

    public void RecordPayment(decimal amountPaid)
    {
        if (amountPaid <= 0) throw new ArgumentException("Amount must be greater than zero.", nameof(amountPaid));

        PaidAmount += amountPaid;
        DueAmount = NetAmount - PaidAmount;

        if (DueAmount <= 0)
        {
            DueAmount = 0;
            Status = PaymentStatus.Paid;
        }
        else
        {
            Status = PaymentStatus.Partial;
        }
    }

    public void SetOverdue()
    {
        if (Status != PaymentStatus.Paid && Status != PaymentStatus.Waived && Status != PaymentStatus.Refunded)
        {
            Status = PaymentStatus.Overdue;
        }
    }
}
