using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Auth.DTOs;
using CampusLifeOS.Domain.Entities.Identity;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.RefreshToken
{
    public class RefreshTokenCommandHandler : IRequestHandler<RefreshTokenCommand, Result<TokenResponseDto>>
    {
        private readonly IRefreshTokenRepository _refreshTokenRepository;
        private readonly IUserRepository _userRepository;
        private readonly ITokenService _tokenService;
        private readonly IUnitOfWork _unitOfWork;

        public RefreshTokenCommandHandler(
            IRefreshTokenRepository refreshTokenRepository,
            IUserRepository userRepository,
            ITokenService tokenService,
            IUnitOfWork unitOfWork)
        {
            _refreshTokenRepository = refreshTokenRepository;
            _userRepository = userRepository;
            _tokenService = tokenService;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result<TokenResponseDto>> Handle(RefreshTokenCommand request, CancellationToken cancellationToken)
        {
            var token = await _refreshTokenRepository.GetByTokenAsync(request.RefreshToken, cancellationToken);

            if (token == null)
            {
                return Result<TokenResponseDto>.Failure("Invalid token", "AUTH_003");
            }

            if (token.IsRevoked)
            {
                // Compromised token detected, revoke all tokens for user
                await _refreshTokenRepository.RevokeAllUserTokensAsync(token.UserId, request.IpAddress, cancellationToken);
                await _unitOfWork.SaveChangesAsync(cancellationToken);
                return Result<TokenResponseDto>.Failure("Invalid token", "AUTH_003");
            }

            if (token.IsExpired)
            {
                return Result<TokenResponseDto>.Failure("Token expired", "AUTH_004");
            }

            var user = token.User;
            if (user == null)
            {
                user = await _userRepository.GetByIdAsync(token.UserId, cancellationToken);
                if (user == null) return Result<TokenResponseDto>.Failure("Invalid token", "AUTH_003");
            }

            var newRefreshTokenString = _tokenService.GenerateRefreshToken();
            var newRefreshToken = Domain.Entities.Identity.RefreshToken.Create(
                newRefreshTokenString,
                user.Id,
                DateTime.UtcNow.AddDays(7),
                request.IpAddress,
                request.UserAgent);

            token.Revoke(request.IpAddress, newRefreshTokenString);
            
            await _refreshTokenRepository.AddAsync(newRefreshToken, cancellationToken);
            
            var permissions = user.Role?.RolePermissions.Select(rp => rp.Permission!.Name).ToList() ?? new System.Collections.Generic.List<string>();
            var newAccessToken = _tokenService.GenerateAccessToken(user, permissions);

            await _unitOfWork.SaveChangesAsync(cancellationToken);

            return Result<TokenResponseDto>.Success(new TokenResponseDto(newAccessToken, 15 * 60, newRefreshTokenString));
        }
    }
}
