namespace CampusLifeOS.Application.Features.Reports.DTOs;

using System.Collections.Generic;
using CampusLifeOS.Domain.Models;

public record LibraryAnalyticsDto(
    int TotalBooks,
    int TotalBorrowed,
    int TotalOverdue,
    decimal TotalFineCollected,
    List<TopBookModel> TopBorrowedBooks
);
