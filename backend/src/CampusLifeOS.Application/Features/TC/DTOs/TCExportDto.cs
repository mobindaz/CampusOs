using System;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.TC.DTOs;

public record TCExportDto(
    string CertificateNumber,
    string EnrollmentNumber,
    string StudentName,
    string Department,
    string Course,
    TCStatus Status,
    DateTime ApplicationDate,
    DateTime? IssueDate,
    int PendingDuesCount
);
