namespace CampusLifeOS.Domain.Models;

public record NotificationRecipientSearchParams(
    bool? IsRead = null,
    bool? IsArchived = null,
    int PageNumber = 1,
    int PageSize = 20,
    string SortBy = "CreatedAt",
    bool SortDescending = true
);
