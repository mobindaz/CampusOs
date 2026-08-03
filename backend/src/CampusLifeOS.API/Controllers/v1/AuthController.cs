using System;
using System.Threading.Tasks;
using CampusLifeOS.Application.Features.Auth.Commands.ForgotPassword;
using CampusLifeOS.Application.Features.Auth.Commands.Login;
using CampusLifeOS.Application.Features.Auth.Commands.Logout;
using CampusLifeOS.Application.Features.Auth.Commands.RefreshToken;
using CampusLifeOS.Application.Features.Auth.Commands.ResetPassword;
using CampusLifeOS.Application.Features.Auth.Commands.VerifyEmail;
using CampusLifeOS.Application.Features.Auth.DTOs;
using CampusLifeOS.Application.Features.Auth.Queries.GetCurrentUser;
using CampusLifeOS.Application.Common.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CampusLifeOS.API.Controllers.v1
{
    /// <summary>
    /// Handles all authentication operations: login, logout, token refresh,
    /// password management, and email verification.
    /// </summary>
    [ApiController]
    [Route("api/v1/auth")]
    [Produces("application/json")]
    public class AuthController : BaseApiController
    {
        private const string RefreshTokenCookieName = "refreshToken";

        /// <summary>
        /// Sets the refresh token as a secure HttpOnly cookie.
        /// The token is NEVER exposed in the JSON response body.
        /// </summary>
        private void SetRefreshTokenCookie(string token, int expiryDays)
        {
            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,          // Requires HTTPS in production
                SameSite = SameSiteMode.Strict,
                Expires = DateTime.UtcNow.AddDays(expiryDays),
                Path = "/api/v1/auth"   // Cookie only sent to auth endpoints
            };
            Response.Cookies.Append(RefreshTokenCookieName, token, cookieOptions);
        }

        private void ClearRefreshTokenCookie()
        {
            Response.Cookies.Delete(RefreshTokenCookieName, new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict,
                Path = "/api/v1/auth"
            });
        }

        private string GetClientIp() =>
            HttpContext.Request.Headers["X-Forwarded-For"].FirstOrDefault()
            ?? HttpContext.Connection.RemoteIpAddress?.ToString()
            ?? "unknown";

        /// <summary>
        /// Authenticates a user and returns a JWT access token.
        /// The refresh token is set as an HttpOnly cookie automatically.
        /// </summary>
        [HttpPost("login")]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> Login([FromBody] LoginRequestDto request)
        {
            var command = new LoginCommand(
                request.Email,
                request.Password,
                GetClientIp(),
                Request.Headers["User-Agent"].ToString(),
                request.RememberMe);

            var result = await Sender.Send(command);

            if (result.IsSuccess && result.Value is not null)
            {
                // Set the refresh token as HttpOnly cookie — never in the body
                SetRefreshTokenCookie(result.Value.RefreshToken, result.Value.RefreshTokenExpiryDays);

                // Return only the safe client-facing fields (no refresh token in body)
                var safeResponse = new
                {
                    result.Value.AccessToken,
                    result.Value.ExpiresIn,
                    result.Value.TokenType,
                    result.Value.User
                };
                return Ok(ApiResponse<object>.Ok(safeResponse, "Login successful"));
            }

            return HandleResult(result);
        }

        /// <summary>
        /// Logs out the current user and revokes the refresh token.
        /// </summary>
        [HttpPost("logout")]
        [Authorize]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
        public async Task<IActionResult> Logout()
        {
            var refreshToken = Request.Cookies[RefreshTokenCookieName];
            var ipAddress = GetClientIp();

            if (!string.IsNullOrEmpty(refreshToken))
            {
                await Sender.Send(new LogoutCommand(refreshToken, ipAddress));
            }

            ClearRefreshTokenCookie();
            return Ok(ApiResponse<object>.Ok(null, "Logged out successfully"));
        }

        /// <summary>
        /// Issues a new access token using the refresh token cookie.
        /// The old refresh token is revoked and a new one is issued (rotation).
        /// </summary>
        [HttpPost("refresh-token")]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> RefreshToken()
        {
            var refreshToken = Request.Cookies[RefreshTokenCookieName];

            if (string.IsNullOrEmpty(refreshToken))
            {
                return Unauthorized(ApiResponse<object>.Fail("Refresh token is missing"));
            }

            var command = new RefreshTokenCommand(
                refreshToken,
                GetClientIp(),
                Request.Headers["User-Agent"].ToString());

            var result = await Sender.Send(command);

            if (result.IsSuccess && result.Value is not null)
            {
                // Rotate the HttpOnly cookie with the brand new refresh token
                SetRefreshTokenCookie(result.Value.NewRefreshToken, 7);

                // Return only the new access token in the body
                var safeResponse = new
                {
                    result.Value.AccessToken,
                    result.Value.ExpiresIn
                };
                return Ok(ApiResponse<object>.Ok(safeResponse, "Token refreshed"));
            }

            ClearRefreshTokenCookie();
            return HandleResult(result);
        }

        /// <summary>
        /// Sends a password reset email if the email exists.
        /// Always returns 200 to prevent email enumeration attacks.
        /// </summary>
        [HttpPost("forgot-password")]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request)
        {
            var result = await Sender.Send(new ForgotPasswordCommand(request.Email));
            return Ok(ApiResponse<object>.Ok(null, "If an account exists with this email, a reset link has been sent"));
        }

        /// <summary>
        /// Resets the user's password using a valid reset token.
        /// All existing refresh tokens are revoked after a successful reset.
        /// </summary>
        [HttpPost("reset-password")]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPasswordCommand command)
        {
            var result = await Sender.Send(command);
            if (result.IsSuccess)
            {
                ClearRefreshTokenCookie();
            }
            return HandleResult(result);
        }

        /// <summary>
        /// Verifies the user's email using the token sent to their inbox.
        /// </summary>
        [HttpPost("verify-email/{token}")]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> VerifyEmail(string token)
        {
            var result = await Sender.Send(new VerifyEmailCommand(token));
            return HandleResult(result);
        }

        /// <summary>
        /// Returns the currently authenticated user's profile and permissions.
        /// </summary>
        [HttpGet("me")]
        [Authorize]
        [ProducesResponseType(typeof(ApiResponse<CurrentUserDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> GetCurrentUser()
        {
            var result = await Sender.Send(new GetCurrentUserQuery());
            return HandleResult(result);
        }
    }
}
