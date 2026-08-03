using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Auth.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.RefreshToken
{
    public record RefreshTokenCommand(string RefreshToken, string IpAddress, string? UserAgent) : IRequest<Result<TokenResponseDto>>;
}
