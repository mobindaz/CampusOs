namespace CampusLifeOS.Domain.Models;

public record PageStatModel(
    string PagePath,
    string PageTitle,
    int ViewCount
);
