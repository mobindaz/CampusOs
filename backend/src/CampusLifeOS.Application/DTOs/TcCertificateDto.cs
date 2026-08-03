using System;

namespace CampusLifeOS.Application.DTOs;

public record TcCertificateDto(
    Guid Id,
    Guid ApplicationId,
    string CertificateNumber,
    string StudentName,
    string StudentEnrollmentNumber,
    string FatherName,
    string MotherName,
    DateOnly DateOfBirth,
    string Department,
    string Program,
    DateOnly AdmissionDate,
    DateOnly LastAttendanceDate,
    string ReasonForLeaving,
    string Conduct,
    string GeneralCharacter,
    DateOnly IssuedDate,
    string? PdfFileUrl,
    string QrCodeData,
    string? QrCodeUrl,
    bool IsDigitallySigned,
    string? SignedByName,
    DateTime? SignedAt,
    bool IsEmailSent,
    DateTime? EmailSentAt
);
