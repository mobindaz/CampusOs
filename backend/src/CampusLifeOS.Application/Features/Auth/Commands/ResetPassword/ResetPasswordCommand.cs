using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.ResetPassword
{
    public record ResetPasswordCommand(string Token, string NewPassword, string ConfirmPassword, string IpAddress) : IRequest<Result>;
}
