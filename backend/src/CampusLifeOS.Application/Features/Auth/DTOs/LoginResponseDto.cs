namespace CampusLifeOS.Application.Features.Auth.DTOs
{
    /// <summary>
    /// Returned from a successful login. RefreshToken is NOT sent in the JSON body —
    /// it is extracted by the controller and set as an HttpOnly cookie only.
    /// </summary>
    public record LoginResponseDto(
        string AccessToken,
        int ExpiresIn,
        string TokenType,
        CurrentUserDto User,
        string RefreshToken,
        int RefreshTokenExpiryDays);
}
