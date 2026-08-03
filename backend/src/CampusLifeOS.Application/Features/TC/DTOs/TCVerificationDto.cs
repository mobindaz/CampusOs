using System;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCVerificationDto(
    bool IsValid,
    string CertificateNumber,
    string StudentName,
    string StudentEnrollmentNumber,
    string DepartmentName,
    string CourseName,
    DateTime? DateOfIssue,
    string? DigitalSignatureHash,
    DateTime VerifiedAt
);
