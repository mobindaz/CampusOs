namespace CampusLifeOS.Domain.Models;

using System.Collections.Generic;

public record LibraryAnalyticsModel(
    int TotalBooks,
    int TotalBorrowed,
    int TotalOverdue,
    decimal TotalFineCollected,
    List<TopBookModel> TopBorrowedBooks
);
