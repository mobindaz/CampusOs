using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Library;

public class BookIssue : AuditableEntity
{
    public Guid BookId { get; private set; }
    public Book Book { get; private set; } = default!;
    public string BookTitle { get; private set; } = default!;
    public string ISBN { get; private set; } = default!;
    public Guid BorrowerId { get; private set; }
    public string BorrowerName { get; private set; } = default!;
    public string BorrowerEmail { get; private set; } = default!;
    public string BorrowerType { get; private set; } = default!;
    public DateTime IssueDate { get; private set; }
    public DateTime DueDate { get; private set; }
    public DateTime? ReturnDate { get; private set; }
    public BorrowStatus Status { get; private set; }
    public decimal FineAmount { get; private set; }
    public bool IsFinePaid { get; private set; }
    public string? Remarks { get; private set; }

    private BookIssue() { }

    public static BookIssue Create(
        Guid bookId,
        string bookTitle,
        string isbn,
        Guid borrowerId,
        string borrowerName,
        string borrowerEmail,
        string borrowerType,
        DateTime dueDate,
        string? remarks = null)
    {
        return new BookIssue
        {
            Id = Guid.NewGuid(),
            BookId = bookId,
            BookTitle = bookTitle,
            ISBN = isbn,
            BorrowerId = borrowerId,
            BorrowerName = borrowerName,
            BorrowerEmail = borrowerEmail,
            BorrowerType = borrowerType,
            IssueDate = DateTime.UtcNow,
            DueDate = dueDate,
            Status = BorrowStatus.Issued,
            Remarks = remarks
        };
    }

    public decimal ReturnBook(DateTime returnDate, decimal finePerDayOverdue = 5.0m)
    {
        ReturnDate = returnDate;
        Status = BorrowStatus.Returned;

        if (returnDate > DueDate)
        {
            var daysOverdue = (returnDate - DueDate).Days;
            FineAmount = daysOverdue * finePerDayOverdue;
        }
        else
        {
            FineAmount = 0;
            IsFinePaid = true;
        }

        return FineAmount;
    }

    public void PayFine()
    {
        IsFinePaid = true;
    }

    public bool IsOverdue(DateTime now) => Status == BorrowStatus.Issued && now > DueDate;
}
