using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.TransferCertificate;

public class TcCertificate : BaseEntity
{
    public Guid ApplicationId { get; private set; }
    public TcApplication TcApplication { get; private set; } = null!;
    public string CertificateNumber { get; private set; } = string.Empty;
    public string StudentName { get; private set; } = string.Empty;
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string FatherName { get; private set; } = string.Empty;
    public string MotherName { get; private set; } = string.Empty;
    public DateOnly DateOfBirth { get; private set; }
    public string Department { get; private set; } = string.Empty;
    public string Program { get; private set; } = string.Empty;
    public DateOnly AdmissionDate { get; private set; }
    public DateOnly LastAttendanceDate { get; private set; }
    public string ReasonForLeaving { get; private set; } = string.Empty;
    public string Conduct { get; private set; } = string.Empty;
    public string GeneralCharacter { get; private set; } = string.Empty;
    public DateOnly IssuedDate { get; private set; }
    public string? PdfFileUrl { get; private set; }
    public string QrCodeData { get; private set; } = string.Empty;
    public string? QrCodeUrl { get; private set; }
    public bool IsDigitallySigned { get; private set; }
    public string? DigitalSignatureData { get; private set; }
    public Guid? SignedByUserId { get; private set; }
    public string? SignedByName { get; private set; }
    public DateTime? SignedAt { get; private set; }
    public bool IsEmailSent { get; private set; }
    public DateTime? EmailSentAt { get; private set; }

    private TcCertificate() { }

    public static TcCertificate Create(Guid applicationId, string certificateNumber, string studentName, string enrollmentNumber, string fatherName, string motherName, DateOnly dateOfBirth, string department, string program, DateOnly admissionDate, DateOnly lastAttendanceDate, string reasonForLeaving, string conduct, string generalCharacter, DateOnly issuedDate, string qrCodeData)
    {
        return new TcCertificate
        {
            Id = Guid.NewGuid(),
            ApplicationId = applicationId,
            CertificateNumber = certificateNumber,
            StudentName = studentName,
            StudentEnrollmentNumber = enrollmentNumber,
            FatherName = fatherName,
            MotherName = motherName,
            DateOfBirth = dateOfBirth,
            Department = department,
            Program = program,
            AdmissionDate = admissionDate,
            LastAttendanceDate = lastAttendanceDate,
            ReasonForLeaving = reasonForLeaving,
            Conduct = conduct,
            GeneralCharacter = generalCharacter,
            IssuedDate = issuedDate,
            QrCodeData = qrCodeData
        };
    }

    public void SetPdfUrl(string url) { PdfFileUrl = url; }
    public void SetQrCodeUrl(string url) { QrCodeUrl = url; }
    public void DigitallySign(Guid signedByUserId, string signedByName, string signatureData)
    {
        IsDigitallySigned = true;
        SignedByUserId = signedByUserId;
        SignedByName = signedByName;
        DigitalSignatureData = signatureData;
        SignedAt = DateTime.UtcNow;
    }
    public void MarkEmailSent()
    {
        IsEmailSent = true;
        EmailSentAt = DateTime.UtcNow;
    }
}
