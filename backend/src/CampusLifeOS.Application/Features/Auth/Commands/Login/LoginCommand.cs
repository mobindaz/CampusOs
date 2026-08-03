using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Auth.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.Login
{
    public record LoginCommand(
        string Email,
        string Password,
        string IpAddress,
        string? UserAgent,
        bool RememberMe) : IRequest<Result<LoginResponseDto>>;
}
