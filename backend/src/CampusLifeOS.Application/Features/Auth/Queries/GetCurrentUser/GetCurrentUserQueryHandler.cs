using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Auth.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Queries.GetCurrentUser
{
    public class GetCurrentUserQueryHandler : IRequestHandler<GetCurrentUserQuery, Result<CurrentUserDto>>
    {
        private readonly ICurrentUserService _currentUserService;
        private readonly IUserRepository _userRepository;

        public GetCurrentUserQueryHandler(ICurrentUserService currentUserService, IUserRepository userRepository)
        {
            _currentUserService = currentUserService;
            _userRepository = userRepository;
        }

        public async Task<Result<CurrentUserDto>> Handle(GetCurrentUserQuery request, CancellationToken cancellationToken)
        {
            if (!_currentUserService.UserId.HasValue)
            {
                return Result<CurrentUserDto>.Failure("User not authenticated", "AUTH_008");
            }

            var user = await _userRepository.GetByIdAsync(_currentUserService.UserId.Value, cancellationToken);
            if (user == null)
            {
                return Result<CurrentUserDto>.Failure("User not found", "AUTH_009");
            }

            var permissions = user.Role?.RolePermissions.Select(rp => rp.Permission!.Name).ToList() ?? new System.Collections.Generic.List<string>();

            var dto = new CurrentUserDto(
                user.Id,
                user.FirstName,
                user.LastName,
                user.FullName,
                user.Email,
                user.Username,
                user.Role?.Name ?? "User",
                user.ProfilePhotoUrl,
                permissions);

            return Result<CurrentUserDto>.Success(dto);
        }
    }
}
