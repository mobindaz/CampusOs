using System.Collections.Generic;
using System.IO;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Features.Students.DTOs;
using ClosedXML.Excel;

namespace CampusLifeOS.Infrastructure.Services.Export;

public class ExcelExportService : IExcelExportService
{
    public async Task<byte[]> ExportStudentsAsync(IReadOnlyList<StudentExportDto> students, CancellationToken cancellationToken)
    {
        using var workbook = new XLWorkbook();
        var worksheet = workbook.Worksheets.Add("Students");

        // Headers
        var headers = new[]
        {
            "Enrollment No", "Full Name", "Email", "Phone", "Gender", "Blood Group", "DOB", "Category",
            "Department", "Program", "Semester", "Year", "Section", "Roll No", "Admission Date", "Type",
            "Status", "Father Name", "Mother Name", "City", "State", "Hostel", "Transport", "Scholarship"
        };

        for (int i = 0; i < headers.Length; i++)
        {
            var cell = worksheet.Cell(1, i + 1);
            cell.Value = headers[i];
            cell.Style.Font.Bold = true;
            cell.Style.Fill.BackgroundColor = XLColor.LightBlue;
        }

        // Data
        for (int i = 0; i < students.Count; i++)
        {
            var s = students[i];
            var row = i + 2;

            worksheet.Cell(row, 1).Value = s.EnrollmentNumber;
            worksheet.Cell(row, 2).Value = s.FullName;
            worksheet.Cell(row, 3).Value = s.Email;
            worksheet.Cell(row, 4).Value = s.PhoneNumber;
            worksheet.Cell(row, 5).Value = s.Gender;
            worksheet.Cell(row, 6).Value = s.BloodGroup;
            worksheet.Cell(row, 7).Value = s.DateOfBirth;
            worksheet.Cell(row, 8).Value = s.Category;
            worksheet.Cell(row, 9).Value = s.Department;
            worksheet.Cell(row, 10).Value = s.Program;
            worksheet.Cell(row, 11).Value = s.Semester;
            worksheet.Cell(row, 12).Value = s.AcademicYear;
            worksheet.Cell(row, 13).Value = s.Section;
            worksheet.Cell(row, 14).Value = s.RollNumber;
            worksheet.Cell(row, 15).Value = s.AdmissionDate;
            worksheet.Cell(row, 16).Value = s.AdmissionType;
            worksheet.Cell(row, 17).Value = s.Status;
            worksheet.Cell(row, 18).Value = s.FatherName;
            worksheet.Cell(row, 19).Value = s.MotherName;
            worksheet.Cell(row, 20).Value = s.CurrentCity;
            worksheet.Cell(row, 21).Value = s.CurrentState;
            worksheet.Cell(row, 22).Value = s.IsHostelResident;
            worksheet.Cell(row, 23).Value = s.IsTransportUser;
            worksheet.Cell(row, 24).Value = s.IsScholarshipHolder;

            if (row % 2 == 0)
            {
                worksheet.Range(row, 1, row, headers.Length).Style.Fill.BackgroundColor = XLColor.LightGray;
            }
        }

        worksheet.SheetView.FreezeRows(1);
        worksheet.Columns().AdjustToContents();
        worksheet.Range(1, 1, 1, headers.Length).SetAutoFilter();

        // Summary row
        var lastRow = students.Count + 2;
        worksheet.Cell(lastRow, 1).Value = "Total Count";
        worksheet.Cell(lastRow, 2).Value = students.Count;
        worksheet.Cell(lastRow, 1).Style.Font.Bold = true;
        worksheet.Cell(lastRow, 2).Style.Font.Bold = true;

        using var stream = new MemoryStream();
        workbook.SaveAs(stream);
        return stream.ToArray();
    }
}
