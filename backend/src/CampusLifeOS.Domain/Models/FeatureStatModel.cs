namespace CampusLifeOS.Domain.Models;

public record FeatureStatModel(
    string FeatureName,
    int AccessCount,
    double PercentageOfTotal
);
