using System;

namespace CampusLifeOS.Application.DTOs;

public record VerifyTcDto(
    string CertificateNumber,
    string StudentName,
    bool IsValid,
    DateOnly IssuedDate,
    string Department,
    string Program
);
