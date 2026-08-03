using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Commands.CancelApplication;

public class CancelApplicationCommandHandler : IRequestHandler<CancelApplicationCommand, Result>
{
    public Task<Result> Handle(CancelApplicationCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result.Success());
    }
}
