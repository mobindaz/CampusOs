using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.VerifyEmail
{
    public record VerifyEmailCommand(string Token) : IRequest<Result>;
}
