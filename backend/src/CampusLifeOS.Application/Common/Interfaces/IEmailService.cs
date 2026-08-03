using System;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface IEmailService
    {
        Task SendEmailVerificationAsync(string toEmail, string toName, string verificationUrl, CancellationToken cancellationToken = default);
        Task SendPasswordResetAsync(string toEmail, string toName, string resetUrl, CancellationToken cancellationToken = default);
        Task SendWelcomeEmailAsync(string toEmail, string toName, CancellationToken cancellationToken = default);
        Task SendLoginAlertAsync(string toEmail, string toName, string ip, DateTime loginTime, CancellationToken cancellationToken = default);
    }
}
