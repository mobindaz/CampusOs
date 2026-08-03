using System;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.IssueCertificate;

public class IssueCertificateCommandHandler(
    ITCApplicationRepository repository)
    : IRequestHandler<IssueCertificateCommand, Result<TCApplicationDto>>
{
    public async Task<Result<TCApplicationDto>> Handle(IssueCertificateCommand request, CancellationToken cancellationToken)
    {
        var application = await repository.GetByIdAsync(request.ApplicationId, cancellationToken, true);
        if (application == null)
            return Result<TCApplicationDto>.Failure("TC Application not found.");

        try
        {
            string rawData = $"{application.CertificateNumber}|{application.StudentId}|{DateTime.UtcNow:yyyyMMdd}";
            using var sha256 = SHA256.Create();
            var hashBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(rawData));
            var hash = BitConverter.ToString(hashBytes).Replace("-", "").ToLowerInvariant();

            application.IssueCertificate(hash, $"https://campuslifeos.com/verify-tc/{application.CertificateNumber}");
            await repository.UpdateAsync(application, cancellationToken);
            
            return Result<TCApplicationDto>.Success(default!);
        }
        catch (Exception ex)
        {
            return Result<TCApplicationDto>.Failure(ex.Message);
        }
    }
}
