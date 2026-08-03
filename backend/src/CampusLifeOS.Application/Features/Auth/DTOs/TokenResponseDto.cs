namespace CampusLifeOS.Application.Features.Auth.DTOs
{
    /// <summary>
    /// Returned from a token refresh. NewRefreshToken is extracted by the controller
    /// and written as an HttpOnly cookie — never exposed in the JSON body.
    /// </summary>
    public record TokenResponseDto(
        string AccessToken,
        int ExpiresIn,
        string NewRefreshToken);
}
