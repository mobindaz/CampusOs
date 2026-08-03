using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Commands.EmailCertificate;

public class EmailCertificateCommandHandler : IRequestHandler<EmailCertificateCommand, Result>
{
    public Task<Result> Handle(EmailCertificateCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result.Success());
    }
}
