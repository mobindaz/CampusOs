namespace CampusLifeOS.Domain.Enumerations;

public enum Grade
{
    APlus = 1, // >= 90%
    A = 2,     // >= 80%
    BPlus = 3, // >= 70%
    B = 4,     // >= 60%
    C = 5,     // >= 50%
    D = 6,     // >= 40% (Passing threshold)
    F = 7      // < 40%
}
