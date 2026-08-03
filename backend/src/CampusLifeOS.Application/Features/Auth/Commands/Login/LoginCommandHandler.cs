using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Auth.DTOs;
using CampusLifeOS.Domain.Entities.Identity;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.Login
{
    public class LoginCommandHandler : IRequestHandler<LoginCommand, Result<LoginResponseDto>>
    {
        private readonly IUserRepository _userRepository;
        private readonly IRefreshTokenRepository _refreshTokenRepository;
        private readonly IPasswordHasherService _passwordHasher;
        private readonly ITokenService _tokenService;
        private readonly IUnitOfWork _unitOfWork;

        public LoginCommandHandler(
            IUserRepository userRepository,
            IRefreshTokenRepository refreshTokenRepository,
            IPasswordHasherService passwordHasher,
            ITokenService tokenService,
            IUnitOfWork unitOfWork)
        {
            _userRepository = userRepository;
            _refreshTokenRepository = refreshTokenRepository;
            _passwordHasher = passwordHasher;
            _tokenService = tokenService;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result<LoginResponseDto>> Handle(LoginCommand request, CancellationToken cancellationToken)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email.ToLower(), cancellationToken);
            if (user == null)
            {
                return Result<LoginResponseDto>.Failure("Invalid credentials", "AUTH_001");
            }

            if (user.IsLockedOut())
            {
                return Result<LoginResponseDto>.Failure("Account locked. Try again later.", "AUTH_002");
            }

            if (!_passwordHasher.VerifyPassword(request.Password, user.PasswordHash))
            {
                user.RecordFailedLogin(5); // max 5 attempts
                await _unitOfWork.SaveChangesAsync(cancellationToken);
                return Result<LoginResponseDto>.Failure("Invalid credentials", "AUTH_001");
            }

            if (user.Status != UserStatus.Active && !user.IsEmailVerified)
            {
                return Result<LoginResponseDto>.Failure("Please verify your email to login.", "AUTH_001");
            }

            user.RecordLogin();
            
            var permissions = user.Role?.RolePermissions.Select(rp => rp.Permission!.Name).ToList() ?? new System.Collections.Generic.List<string>();
            var accessToken = _tokenService.GenerateAccessToken(user, permissions);
            
            var refreshTokenString = _tokenService.GenerateRefreshToken();
            var refreshTokenExpiry = request.RememberMe ? DateTime.UtcNow.AddDays(30) : DateTime.UtcNow.AddDays(7);
            
            var refreshToken = RefreshToken.Create(
                refreshTokenString,
                user.Id,
                refreshTokenExpiry,
                request.IpAddress,
                request.UserAgent);

            await _refreshTokenRepository.AddAsync(refreshToken, cancellationToken);
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var currentUserDto = new CurrentUserDto(
                user.Id,
                user.FirstName,
                user.LastName,
                user.FullName,
                user.Email,
                user.Username,
                user.Role?.Name ?? "User",
                user.ProfilePhotoUrl,
                permissions);

            var expiryDays = request.RememberMe ? 30 : 7;
            return Result<LoginResponseDto>.Success(new LoginResponseDto(
                accessToken,
                15 * 60,
                "Bearer",
                currentUserDto,
                refreshTokenString,
                expiryDays));
        }
    }
}
