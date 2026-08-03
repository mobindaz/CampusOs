using System;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MimeKit;
using MimeKit.Text;

namespace CampusLifeOS.Infrastructure.Services.Email
{
    public class EmailService : IEmailService
    {
        private readonly EmailSettings _settings;
        private readonly ILogger<EmailService> _logger;

        public EmailService(IOptions<EmailSettings> settings, ILogger<EmailService> logger)
        {
            _settings = settings.Value;
            _logger = logger;
        }

        private async Task SendEmailAsync(string toEmail, string toName, string subject, string htmlBody, CancellationToken cancellationToken)
        {
            try
            {
                var message = new MimeMessage();
                message.From.Add(new MailboxAddress(_settings.FromName, _settings.FromEmail));
                message.To.Add(new MailboxAddress(toName, toEmail));
                message.Subject = subject;

                message.Body = new TextPart(TextFormat.Html)
                {
                    Text = htmlBody
                };

                using var client = new SmtpClient();
                
                var secureSocketOptions = _settings.EnableSsl ? SecureSocketOptions.StartTls : SecureSocketOptions.None;
                await client.ConnectAsync(_settings.SmtpHost, _settings.Port, secureSocketOptions, cancellationToken);

                if (!string.IsNullOrEmpty(_settings.Username))
                {
                    await client.AuthenticateAsync(_settings.Username, _settings.Password, cancellationToken);
                }

                await client.SendAsync(message, cancellationToken);
                await client.DisconnectAsync(true, cancellationToken);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send email to {ToEmail}", toEmail);
                // Depending on requirements, we might throw or swallow. Swallowing here so as not to break flow,
                // but real app might use background jobs with retries.
            }
        }

        public async Task SendEmailVerificationAsync(string toEmail, string toName, string verificationUrl, CancellationToken cancellationToken = default)
        {
            var subject = "Verify your email - Campus Life OS";
            var body = $@"
                <div style='font-family: Arial, sans-serif; padding: 20px;'>
                    <h2>Welcome to Campus Life OS</h2>
                    <p>Hi {toName},</p>
                    <p>Please click the link below to verify your email address:</p>
                    <p><a href='{verificationUrl}' style='display:inline-block; padding:10px 20px; background-color:#007bff; color:#fff; text-decoration:none; border-radius:5px;'>Verify Email</a></p>
                    <p>Or copy this link: {verificationUrl}</p>
                </div>";
            await SendEmailAsync(toEmail, toName, subject, body, cancellationToken);
        }

        public async Task SendPasswordResetAsync(string toEmail, string toName, string resetUrl, CancellationToken cancellationToken = default)
        {
            var subject = "Reset your password - Campus Life OS";
            var body = $@"
                <div style='font-family: Arial, sans-serif; padding: 20px;'>
                    <h2>Password Reset Request</h2>
                    <p>Hi {toName},</p>
                    <p>You requested to reset your password. Click the link below to set a new password:</p>
                    <p><a href='{resetUrl}' style='display:inline-block; padding:10px 20px; background-color:#dc3545; color:#fff; text-decoration:none; border-radius:5px;'>Reset Password</a></p>
                    <p>If you did not request this, please ignore this email.</p>
                </div>";
            await SendEmailAsync(toEmail, toName, subject, body, cancellationToken);
        }

        public async Task SendWelcomeEmailAsync(string toEmail, string toName, CancellationToken cancellationToken = default)
        {
            var subject = "Welcome to Campus Life OS!";
            var body = $@"
                <div style='font-family: Arial, sans-serif; padding: 20px;'>
                    <h2>Welcome aboard!</h2>
                    <p>Hi {toName},</p>
                    <p>Your account has been successfully created and verified.</p>
                </div>";
            await SendEmailAsync(toEmail, toName, subject, body, cancellationToken);
        }

        public async Task SendLoginAlertAsync(string toEmail, string toName, string ip, DateTime loginTime, CancellationToken cancellationToken = default)
        {
            var subject = "New Login Alert - Campus Life OS";
            var body = $@"
                <div style='font-family: Arial, sans-serif; padding: 20px;'>
                    <h2>Security Alert</h2>
                    <p>Hi {toName},</p>
                    <p>A new login was detected for your account.</p>
                    <ul>
                        <li>IP Address: {ip}</li>
                        <li>Time: {loginTime:yyyy-MM-dd HH:mm:ss} UTC</li>
                    </ul>
                    <p>If this wasn't you, please reset your password immediately.</p>
                </div>";
            await SendEmailAsync(toEmail, toName, subject, body, cancellationToken);
        }
    }
}
