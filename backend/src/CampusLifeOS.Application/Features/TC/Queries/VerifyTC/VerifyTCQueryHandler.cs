using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.VerifyTC;

public class VerifyTCQueryHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<VerifyTCQuery, Result<TCVerificationDto>>
{
    public async Task<Result<TCVerificationDto>> Handle(VerifyTCQuery request, CancellationToken cancellationToken)
    {
        var tc = await repository.GetByCertificateNumberAsync(request.CertificateNumber, cancellationToken);
        if (tc == null || tc.Status != Domain.Enumerations.TCStatus.Issued)
            return Result<TCVerificationDto>.Failure("Invalid Certificate.");

        return Result<TCVerificationDto>.Success(new TCVerificationDto(
            true, tc.CertificateNumber, tc.StudentName, tc.StudentEnrollmentNumber,
            tc.DepartmentName, tc.CourseName, tc.DateOfIssue, tc.DigitalSignatureHash, DateTime.UtcNow
        ));
    }
}
