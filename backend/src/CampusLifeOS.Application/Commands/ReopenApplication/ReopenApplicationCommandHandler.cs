using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.ReopenApplication;

public class ReopenApplicationCommandHandler : IRequestHandler<ReopenApplicationCommand, Result<TcApplicationDto>>
{
    public Task<Result<TcApplicationDto>> Handle(ReopenApplicationCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result<TcApplicationDto>.Success(null!));
    }
}
