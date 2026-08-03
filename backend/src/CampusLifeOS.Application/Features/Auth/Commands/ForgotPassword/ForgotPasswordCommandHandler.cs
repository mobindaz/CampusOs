using System;
using System.Security.Cryptography;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.ForgotPassword
{
    public class ForgotPasswordCommandHandler : IRequestHandler<ForgotPasswordCommand, Result>
    {
        private readonly IUserRepository _userRepository;
        private readonly IEmailService _emailService;
        private readonly IUnitOfWork _unitOfWork;

        public ForgotPasswordCommandHandler(
            IUserRepository userRepository,
            IEmailService emailService,
            IUnitOfWork unitOfWork)
        {
            _userRepository = userRepository;
            _emailService = emailService;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result> Handle(ForgotPasswordCommand request, CancellationToken cancellationToken)
        {
            var user = await _userRepository.GetByEmailAsync(request.Email.ToLower(), cancellationToken);
            if (user == null)
            {
                return Result.Success(); // Don't leak user existence
            }

            var resetToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
            user.SetPasswordResetToken(resetToken, DateTime.UtcNow.AddHours(1));

            await _unitOfWork.SaveChangesAsync(cancellationToken);

            var resetUrl = $"http://localhost:5173/reset-password?token={Uri.EscapeDataString(resetToken)}";
            
            await _emailService.SendPasswordResetAsync(user.Email, user.FullName, resetUrl, cancellationToken);

            return Result.Success();
        }
    }
}
