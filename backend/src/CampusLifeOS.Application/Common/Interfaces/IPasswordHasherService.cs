using CampusLifeOS.Application.Common.Interfaces;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface IPasswordHasherService
    {
        string HashPassword(string password);
        bool VerifyPassword(string password, string hash);
    }
}
