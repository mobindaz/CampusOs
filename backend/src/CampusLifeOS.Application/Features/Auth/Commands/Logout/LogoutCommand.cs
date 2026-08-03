using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.Logout
{
    public record LogoutCommand(string RefreshToken, string IpAddress) : IRequest<Result>;
}
