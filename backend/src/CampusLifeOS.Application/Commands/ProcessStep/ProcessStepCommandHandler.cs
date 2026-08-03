using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.ProcessStep;

public class ProcessStepCommandHandler : IRequestHandler<ProcessStepCommand, Result<TcApplicationDto>>
{
    public Task<Result<TcApplicationDto>> Handle(ProcessStepCommand request, CancellationToken cancellationToken)
    {
        return Task.FromResult(Result<TcApplicationDto>.Success(null!)); // Placeholder
    }
}
