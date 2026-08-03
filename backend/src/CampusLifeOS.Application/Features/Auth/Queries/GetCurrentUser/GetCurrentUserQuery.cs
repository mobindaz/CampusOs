using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Auth.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Queries.GetCurrentUser
{
    public record GetCurrentUserQuery : IRequest<Result<CurrentUserDto>>;
}
