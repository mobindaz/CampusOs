namespace CampusLifeOS.Domain.Models;

public record MonthlyRevenueModel(
    string MonthYear,
    decimal AmountCollected,
    int InvoicesIssued
);
