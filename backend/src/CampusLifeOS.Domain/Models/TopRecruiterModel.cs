namespace CampusLifeOS.Domain.Models;

public record TopRecruiterModel(
    string CompanyName,
    int OffersCount,
    decimal AveragePackageLpa
);
