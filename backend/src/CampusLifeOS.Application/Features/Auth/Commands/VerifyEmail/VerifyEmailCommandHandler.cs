using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Auth.Commands.VerifyEmail
{
    public class VerifyEmailCommandHandler : IRequestHandler<VerifyEmailCommand, Result>
    {
        private readonly IUserRepository _userRepository;
        private readonly IUnitOfWork _unitOfWork;

        public VerifyEmailCommandHandler(IUserRepository userRepository, IUnitOfWork unitOfWork)
        {
            _userRepository = userRepository;
            _unitOfWork = unitOfWork;
        }

        public async Task<Result> Handle(VerifyEmailCommand request, CancellationToken cancellationToken)
        {
            var user = await _userRepository.GetByEmailVerificationTokenAsync(request.Token, cancellationToken);
            
            if (user == null)
            {
                return Result.Failure("Invalid verification token", "AUTH_006");
            }

            if (user.IsEmailVerified)
            {
                return Result.Failure("Email already verified", "AUTH_007");
            }

            if (user.EmailVerificationTokenExpiresAt < DateTime.UtcNow)
            {
                return Result.Failure("Verification token expired", "AUTH_006");
            }

            user.SetEmailVerified();
            await _unitOfWork.SaveChangesAsync(cancellationToken);

            return Result.Success();
        }
    }
}
