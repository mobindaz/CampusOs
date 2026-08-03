using System;
using System.Collections.Generic;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Features.Students.DTOs;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace CampusLifeOS.Infrastructure.Services.Export;

public class PdfExportService : IPdfExportService
{
    public PdfExportService()
    {
        QuestPDF.Settings.License = LicenseType.Community;
    }

    public Task<byte[]> ExportStudentsAsync(IReadOnlyList<StudentExportDto> students, CancellationToken cancellationToken)
    {
        var document = Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Size(PageSizes.A4.Landscape());
                page.Margin(1, Unit.Centimetre);
                page.PageColor(Colors.White);
                page.DefaultTextStyle(x => x.FontSize(10));

                page.Header().Element(ComposeHeader);
                page.Content().Element(x => ComposeContent(x, students));
                page.Footer().Element(ComposeFooter);
            });
        });

        return Task.FromResult(document.GeneratePdf());
    }

    public Task<byte[]> ExportStudentProfileAsync(StudentDetailDto student, CancellationToken cancellationToken)
    {
        var document = Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Size(PageSizes.A4.Portrait());
                page.Margin(2, Unit.Centimetre);
                page.PageColor(Colors.White);
                page.DefaultTextStyle(x => x.FontSize(11));

                page.Header().Text("Student Profile").SemiBold().FontSize(20).FontColor(Colors.Blue.Darken2);
                
                page.Content().Column(x =>
                {
                    x.Spacing(20);
                    
                    x.Item().Text($"Name: {student.FullName}");
                    x.Item().Text($"Enrollment Number: {student.EnrollmentNumber}");
                    x.Item().Text($"Email: {student.Email}");
                    x.Item().Text($"Department: {student.DepartmentName}");
                    x.Item().Text($"Program: {student.ProgramName}");
                    x.Item().Text($"Semester: {student.Semester}");
                    x.Item().Text($"Status: {student.StatusLabel}");
                    
                    // Add more details as needed for the complete profile
                });

                page.Footer().AlignCenter().Text(x =>
                {
                    x.Span("Page ");
                    x.CurrentPageNumber();
                    x.Span(" of ");
                    x.TotalPages();
                });
            });
        });

        return Task.FromResult(document.GeneratePdf());
    }

    private void ComposeHeader(IContainer container)
    {
        container.Row(row =>
        {
            row.RelativeItem().Column(column =>
            {
                column.Item().Text("Campus Life OS").FontSize(20).SemiBold().FontColor(Colors.Blue.Darken2);
                column.Item().Text("Student Report").FontSize(14).FontColor(Colors.Grey.Darken1);
                column.Item().Text($"Generated on {DateTime.Now:MMM dd, yyyy HH:mm}").FontSize(10);
            });
        });
    }

    private void ComposeContent(IContainer container, IReadOnlyList<StudentExportDto> students)
    {
        container.PaddingVertical(1, Unit.Centimetre).Table(table =>
        {
            table.ColumnsDefinition(columns =>
            {
                columns.RelativeColumn(); // Enrollment
                columns.RelativeColumn(2); // Name
                columns.RelativeColumn(); // Dept
                columns.RelativeColumn(); // Sem
                columns.RelativeColumn(); // Status
            });

            table.Header(header =>
            {
                header.Cell().Text("Enrollment No").SemiBold();
                header.Cell().Text("Full Name").SemiBold();
                header.Cell().Text("Department").SemiBold();
                header.Cell().Text("Semester").SemiBold();
                header.Cell().Text("Status").SemiBold();
                
                header.Cell().ColumnSpan(5).PaddingVertical(5).BorderBottom(1).BorderColor(Colors.Black);
            });

            foreach (var s in students)
            {
                table.Cell().Text(s.EnrollmentNumber);
                table.Cell().Text(s.FullName);
                table.Cell().Text(s.Department);
                table.Cell().Text(s.Semester.ToString());
                table.Cell().Text(s.Status);
            }
        });
    }

    private void ComposeFooter(IContainer container)
    {
        container.AlignCenter().Text(x =>
        {
            x.Span("Page ");
            x.CurrentPageNumber();
            x.Span(" of ");
            x.TotalPages();
        });
    }
}
