using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.GenerateCertificate;

public class GenerateCertificateCommandHandler : IRequestHandler<GenerateCertificateCommand, Result<TcCertificateDto>>
{
    public Task<Result<TcCertificateDto>> Handle(GenerateCertificateCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result<TcCertificateDto>.Success(null!));
    }
}
