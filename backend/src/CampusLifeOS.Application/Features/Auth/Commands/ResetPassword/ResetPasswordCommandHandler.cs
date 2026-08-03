using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.ResetPassword
{
    public class ResetPasswordCommandHandler : IRequestHandler<ResetPasswordCommand, Result>
    {
        private readonly IUserRepository _userRepository;
        private readonly IRefreshTokenRepository _refreshTokenRepository;
        private readonly IPasswordHasherService _passwordHasher;
        private readonly IUnitOfWork _unitOfWork;

        public ResetPasswordCommandHandler(
            IUserRepository userRepository,
            IRefreshTokenRepository refreshTokenRepository,
            IPasswordHasherService passwordHasher,
            IUnitOfWork unitOfWork)
        {
            _userRepository = userRepository;
            _refreshTokenRepository = refreshTokenRepository;
            _passwordHasher = passwordHasher;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result> Handle(ResetPasswordCommand request, CancellationToken cancellationToken)
        {
            var user = await _userRepository.GetByPasswordResetTokenAsync(request.Token, cancellationToken);
            if (user == null || user.PasswordResetTokenExpiresAt < DateTime.UtcNow)
            {
                return Result.Failure("Invalid or expired reset token", "AUTH_005");
            }

            var hash = _passwordHasher.HashPassword(request.NewPassword);
            user.UpdatePassword(hash);
            user.ClearPasswordResetToken();
            user.Unlock();

            // Revoke all existing refresh tokens for security
            await _refreshTokenRepository.RevokeAllUserTokensAsync(user.Id, request.IpAddress, cancellationToken);

            await _unitOfWork.SaveChangesAsync(cancellationToken);

            return Result.Success();
        }
    }
}
