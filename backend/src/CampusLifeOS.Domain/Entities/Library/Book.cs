using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Library;

public class Book : AuditableEntity
{
    public string ISBN { get; private set; } = default!;
    public string Title { get; private set; } = default!;
    public string Author { get; private set; } = default!;
    public string Publisher { get; private set; } = default!;
    public string? Edition { get; private set; }
    public int PublishYear { get; private set; }
    public BookCategory Category { get; private set; }
    public int TotalCopies { get; private set; }
    public int AvailableCopies { get; private set; }
    public string RackLocation { get; private set; } = default!;
    public string? Barcode { get; private set; }
    public string? QRCode { get; private set; }
    public bool IsDigitalBook { get; private set; } = false;
    public string? EBookPdfUrl { get; private set; }
    public Guid? DepartmentId { get; private set; }
    public int ReservationsCount { get; private set; } = 0;
    public decimal DailyFineRate { get; private set; } = 5.0m;
    public string? CoverImageUrl { get; private set; }
    public decimal Price { get; private set; }
    public BookStatus Status { get; private set; }

    private readonly List<BookIssue> _issues = new();
    public IReadOnlyCollection<BookIssue> Issues => _issues.AsReadOnly();

    public bool IsAvailable => AvailableCopies > 0;

    private Book() { }

    public static Book Create(
        string isbn, 
        string title, 
        string author, 
        string publisher, 
        int publishYear, 
        BookCategory category, 
        int totalCopies, 
        string rackLocation, 
        decimal price, 
        string? edition = null, 
        string? coverImageUrl = null)
    {
        return new Book
        {
            Id = Guid.NewGuid(),
            ISBN = isbn,
            Title = title,
            Author = author,
            Publisher = publisher,
            PublishYear = publishYear,
            Category = category,
            TotalCopies = totalCopies,
            AvailableCopies = totalCopies,
            RackLocation = rackLocation,
            Price = price,
            Edition = edition,
            CoverImageUrl = coverImageUrl,
            Status = BookStatus.Available
        };
    }

    public void Update(
        string isbn, 
        string title, 
        string author, 
        string publisher, 
        int publishYear, 
        BookCategory category, 
        int totalCopies, 
        string rackLocation, 
        decimal price, 
        BookStatus status,
        string? edition = null, 
        string? coverImageUrl = null)
    {
        ISBN = isbn;
        Title = title;
        Author = author;
        Publisher = publisher;
        PublishYear = publishYear;
        Category = category;
        
        int difference = totalCopies - TotalCopies;
        TotalCopies = totalCopies;
        AvailableCopies += difference;

        RackLocation = rackLocation;
        Price = price;
        Status = status;
        Edition = edition;
        CoverImageUrl = coverImageUrl;
    }

    public void IssueCopy()
    {
        if (AvailableCopies <= 0)
            throw new InvalidOperationException(""No copies available to issue."");

        AvailableCopies--;
        if (AvailableCopies == 0)
        {
            Status = BookStatus.Issued;
        }
    }

    public void ReturnCopy()
    {
        AvailableCopies++;
        Status = BookStatus.Available;
    }
}
