using System;
using System.Linq;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Departments;
using CampusLifeOS.Infrastructure.Persistence;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.API.Controllers.v1
{
    [ApiController]
    [Route("api/v1/saas/colleges")]
    [Authorize]
    public class SaaSCollegeController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public SaaSCollegeController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllColleges()
        {
            var colleges = await _dbContext.Colleges
                .AsNoTracking()
                .OrderBy(c => c.Name)
                .Select(c => new
                {
                    c.Id,
                    c.Name,
                    c.Code,
                    c.Address,
                    c.ContactEmail,
                    c.Phone,
                    c.LogoUrl,
                    c.IsActive,
                    DepartmentsCount = c.Departments.Count(),
                    BuildingsCount = c.Buildings.Count(),
                    StudentsCount = _dbContext.Students.Count(s => s.Department != null && s.Department.CollegeId == c.Id),
                    TeachersCount = _dbContext.Teachers.Count(t => t.Department != null && t.Department.CollegeId == c.Id)
                })
                .ToListAsync();

            return Ok(new ApiResponse<object>
            {
                success = true,
                isSuccess = true,
                statusCode = 200,
                data = colleges,
                message = "SaaS Colleges retrieved successfully"
            });
        }

        [HttpPost]
        public async Task<IActionResult> OnboardCollege([FromBody] OnboardCollegeDto dto)
        {
            if (await _dbContext.Colleges.AnyAsync(c => c.Code.ToLower() == dto.Code.ToLower()))
            {
                return BadRequest(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 400, message = "College with this code already exists" });
            }

            var college = College.Create(dto.Name, dto.Code, dto.Address, dto.ContactEmail, dto.Phone, dto.LogoUrl);
            _dbContext.Colleges.Add(college);
            await _dbContext.SaveChangesAsync();

            // Auto-provision initial default academic year for new tenant
            var currentYear = DateTime.UtcNow.Year;
            var academicYear = AcademicYear.Create($"{currentYear}-{currentYear + 1}", DateTime.UtcNow, DateTime.UtcNow.AddYears(1), true);
            _dbContext.AcademicYears.Add(academicYear);
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<College>
            {
                success = true,
                isSuccess = true,
                statusCode = 201,
                data = college,
                message = $"College tenant '{college.Name}' onboarded successfully"
            });
        }

        [PATCH("{id:guid}/status")]
        public async Task<IActionResult> ToggleCollegeStatus(Guid id, [FromBody] ToggleCollegeStatusDto dto)
        {
            var college = await _dbContext.Colleges.FindAsync(id);
            if (college == null) return NotFound(new ApiResponse<object> { success = false, isSuccess = false, statusCode = 404, message = "College not found" });

            college.Update(college.Name, college.Code, college.Address, college.ContactEmail, college.Phone, college.LogoUrl, dto.IsActive);
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<object>
            {
                success = true,
                isSuccess = true,
                statusCode = 200,
                message = $"College status updated to {(dto.IsActive ? "Active" : "Suspended")}"
            });
        }

        [HttpGet("{id:guid}/stats")]
        public async Task<IActionResult> GetCollegeStats(Guid id)
        {
            var college = await _dbContext.Colleges.FindAsync(id);
            if (college == null) return NotFound();

            var stats = new
            {
                CollegeId = id,
                CollegeName = college.Name,
                CollegeCode = college.Code,
                DepartmentsCount = await _dbContext.Departments.CountAsync(d => d.CollegeId == id),
                StudentsCount = await _dbContext.Students.CountAsync(s => s.Department != null && s.Department.CollegeId == id),
                TeachersCount = await _dbContext.Teachers.CountAsync(t => t.Department != null && t.Department.CollegeId == id),
                IsActive = college.IsActive
            };

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = stats, message = "College statistics retrieved" });
        }
    }

    public record OnboardCollegeDto(string Name, string Code, string? Address, string? ContactEmail, string? Phone, string? LogoUrl);
    public record ToggleCollegeStatusDto(bool IsActive);
}
