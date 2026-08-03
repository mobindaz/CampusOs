using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.SignCertificate;

public class SignCertificateCommandHandler : IRequestHandler<SignCertificateCommand, Result<TcCertificateDto>>
{
    public Task<Result<TcCertificateDto>> Handle(SignCertificateCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result<TcCertificateDto>.Success(null!));
    }
}
