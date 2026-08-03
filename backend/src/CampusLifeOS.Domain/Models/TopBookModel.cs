namespace CampusLifeOS.Domain.Models;

using System;

public record TopBookModel(
    Guid BookId,
    string Title,
    string Author,
    string ISBN,
    int TimesIssued
);
