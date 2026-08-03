using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Entities.TC;

namespace CampusLifeOS.Application.Features.TC.Commands.ApplyTC;

public class ApplyTCCommandHandler(
    ITCApplicationRepository tcApplicationRepository,
    ITCWorkflowConfigRepository workflowConfigRepository)
    : IRequestHandler<ApplyTCCommand, Result<TCApplicationDto>>
{
    public async Task<Result<TCApplicationDto>> Handle(ApplyTCCommand request, CancellationToken cancellationToken)
    {
        // Dummy student data, ideally fetch from student service
        var application = TCApplication.Create(
            request.Data.StudentId,
            $"ENR-{request.Data.StudentId.ToString()[..8]}",
            "John Doe",
            "Computer Science",
            "B.Tech",
            "2023-2024",
            request.Data.ReasonForLeaving
        );

        var config = await workflowConfigRepository.GetActiveConfigAsync(null, cancellationToken);
        if (config != null)
        {
            // Parse active stages json and add to application (Simplified for brevity)
            // application.AddStage(TCClearanceStage.Create(application.Id, ...));
        }

        await tcApplicationRepository.AddAsync(application, cancellationToken);

        // Dummy mapping for response
        var dto = new TCApplicationDto(
            application.Id,
            application.CertificateNumber,
            application.StudentId,
            application.StudentEnrollmentNumber,
            application.StudentName,
            application.DepartmentName,
            application.CourseName,
            application.AcademicYear,
            application.ReasonForLeaving,
            application.CharacterAndConduct,
            application.DateOfApplication,
            application.DateOfIssue,
            application.Status,
            application.Status.ToString(),
            application.DigitalSignatureHash,
            application.VerificationQrCodeUrl,
            0,
            [],
            [],
            []
        );

        return Result<TCApplicationDto>.Success(dto);
    }
}
