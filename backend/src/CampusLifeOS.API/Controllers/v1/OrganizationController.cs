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
    [Route("api/v1/organization")]
    [Authorize]
    public class OrganizationController : ControllerBase
    {
        private readonly ApplicationDbContext _dbContext;

        public OrganizationController(ApplicationDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        #region Colleges (Multi-Campus)
        [HttpGet("colleges")]
        public async Task<IActionResult> GetColleges()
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
                    BuildingsCount = c.Buildings.Count()
                })
                .ToListAsync();

            return Ok(new ApiResponse<object>
            {
                success = true,
                isSuccess = true,
                statusCode = 200,
                data = colleges,
                message = "Colleges retrieved successfully"
            });
        }

        [HttpPost("colleges")]
        public async Task<IActionResult> CreateCollege([FromBody] CreateCollegeDto dto)
        {
            var college = College.Create(dto.Name, dto.Code, dto.Address, dto.ContactEmail, dto.Phone, dto.LogoUrl);
            _dbContext.Colleges.Add(college);
            await _dbContext.SaveChangesAsync();

            return Ok(new ApiResponse<College>
            {
                success = true,
                isSuccess = true,
                statusCode = 201,
                data = college,
                message = "College campus created successfully"
            });
        }
        #endregion

        #region Branches
        [HttpGet("branches")]
        public async Task<IActionResult> GetBranches([FromQuery] Guid? programId)
        {
            var query = _dbContext.Branches.AsNoTracking().AsQueryable();
            if (programId.HasValue) query = query.Where(b => b.ProgramId == programId.Value);

            var branches = await query
                .Select(b => new
                {
                    b.Id,
                    b.ProgramId,
                    ProgramName = b.Program != null ? b.Program.Name : string.Empty,
                    b.Name,
                    b.Code,
                    b.Description,
                    b.IsActive
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = branches, message = "Branches retrieved" });
        }

        [HttpPost("branches")]
        public async Task<IActionResult> CreateBranch([FromBody] CreateBranchDto dto)
        {
            var branch = Branch.Create(dto.ProgramId, dto.Name, dto.Code, dto.Description);
            _dbContext.Branches.Add(branch);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<Branch> { success = true, isSuccess = true, statusCode = 201, data = branch, message = "Branch created" });
        }
        #endregion

        #region Academic Years & Semesters
        [HttpGet("academic-years")]
        public async Task<IActionResult> GetAcademicYears()
        {
            var years = await _dbContext.AcademicYears
                .AsNoTracking()
                .OrderByDescending(a => a.StartDate)
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = years, message = "Academic years retrieved" });
        }

        [HttpPost("academic-years")]
        public async Task<IActionResult> CreateAcademicYear([FromBody] CreateAcademicYearDto dto)
        {
            var year = AcademicYear.Create(dto.YearName, dto.StartDate, dto.EndDate, dto.IsCurrent);
            if (dto.IsCurrent)
            {
                var existingCurrent = await _dbContext.AcademicYears.Where(y => y.IsCurrent).ToListAsync();
                foreach (var y in existingCurrent) y.SetCurrent(false);
            }

            _dbContext.AcademicYears.Add(year);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<AcademicYear> { success = true, isSuccess = true, statusCode = 201, data = year, message = "Academic year created" });
        }

        [HttpGet("semesters")]
        public async Task<IActionResult> GetSemesters([FromQuery] Guid? programId, [FromQuery] Guid? academicYearId)
        {
            var query = _dbContext.Semesters.AsNoTracking().AsQueryable();
            if (programId.HasValue) query = query.Where(s => s.ProgramId == programId.Value);
            if (academicYearId.HasValue) query = query.Where(s => s.AcademicYearId == academicYearId.Value);

            var semesters = await query
                .Select(s => new
                {
                    s.Id,
                    s.AcademicYearId,
                    AcademicYearName = s.AcademicYear != null ? s.AcademicYear.YearName : string.Empty,
                    s.ProgramId,
                    ProgramName = s.Program != null ? s.Program.Name : string.Empty,
                    s.SemesterNumber,
                    s.Name,
                    s.StartDate,
                    s.EndDate,
                    s.IsActive
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = semesters, message = "Semesters retrieved" });
        }

        [HttpPost("semesters")]
        public async Task<IActionResult> CreateSemester([FromBody] CreateSemesterDto dto)
        {
            var semester = Semester.Create(dto.AcademicYearId, dto.ProgramId, dto.SemesterNumber, dto.Name, dto.StartDate, dto.EndDate);
            _dbContext.Semesters.Add(semester);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<Semester> { success = true, isSuccess = true, statusCode = 201, data = semester, message = "Semester created" });
        }
        #endregion

        #region Subjects
        [HttpGet("subjects")]
        public async Task<IActionResult> GetSubjects([FromQuery] Guid? departmentId, [FromQuery] Guid? programId)
        {
            var query = _dbContext.Subjects.AsNoTracking().AsQueryable();
            if (departmentId.HasValue) query = query.Where(s => s.DepartmentId == departmentId.Value);
            if (programId.HasValue) query = query.Where(s => s.ProgramId == programId.Value);

            var subjects = await query
                .Select(s => new
                {
                    s.Id,
                    s.DepartmentId,
                    DepartmentName = s.Department != null ? s.Department.Name : string.Empty,
                    s.ProgramId,
                    ProgramName = s.Program != null ? s.Program.Name : string.Empty,
                    s.SemesterId,
                    s.SubjectName,
                    s.Code,
                    s.Credits,
                    s.SubjectType,
                    s.IsActive
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = subjects, message = "Subjects retrieved" });
        }

        [HttpPost("subjects")]
        public async Task<IActionResult> CreateSubject([FromBody] CreateSubjectDto dto)
        {
            var subject = Subject.Create(dto.DepartmentId, dto.ProgramId, dto.SubjectName, dto.Code, dto.Credits, dto.SubjectType, dto.SemesterId);
            _dbContext.Subjects.Add(subject);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<Subject> { success = true, isSuccess = true, statusCode = 201, data = subject, message = "Subject created" });
        }
        #endregion

        #region Buildings & Classrooms
        [HttpGet("buildings")]
        public async Task<IActionResult> GetBuildings()
        {
            var buildings = await _dbContext.Buildings
                .AsNoTracking()
                .Select(b => new
                {
                    b.Id,
                    b.CollegeId,
                    CollegeName = b.College != null ? b.College.Name : string.Empty,
                    b.Name,
                    b.Code,
                    b.FloorsCount,
                    b.IsActive,
                    ClassroomsCount = b.Classrooms.Count()
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = buildings, message = "Buildings retrieved" });
        }

        [HttpPost("buildings")]
        public async Task<IActionResult> CreateBuilding([FromBody] CreateBuildingDto dto)
        {
            var building = Building.Create(dto.Name, dto.Code, dto.FloorsCount, dto.CollegeId);
            _dbContext.Buildings.Add(building);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<Building> { success = true, isSuccess = true, statusCode = 201, data = building, message = "Building created" });
        }

        [HttpGet("classrooms")]
        public async Task<IActionResult> GetClassrooms([FromQuery] Guid? buildingId)
        {
            var query = _dbContext.Classrooms.AsNoTracking().AsQueryable();
            if (buildingId.HasValue) query = query.Where(c => c.BuildingId == buildingId.Value);

            var rooms = await query
                .Select(c => new
                {
                    c.Id,
                    c.BuildingId,
                    BuildingName = c.Building != null ? c.Building.Name : string.Empty,
                    c.RoomNumber,
                    c.Capacity,
                    c.RoomType,
                    c.AmenitiesJson,
                    c.IsActive
                })
                .ToListAsync();

            return Ok(new ApiResponse<object> { success = true, isSuccess = true, statusCode = 200, data = rooms, message = "Classrooms retrieved" });
        }

        [HttpPost("classrooms")]
        public async Task<IActionResult> CreateClassroom([FromBody] CreateClassroomDto dto)
        {
            var classroom = Classroom.Create(dto.BuildingId, dto.RoomNumber, dto.Capacity, dto.RoomType, dto.AmenitiesJson);
            _dbContext.Classrooms.Add(classroom);
            await _dbContext.SaveChangesAsync();
            return Ok(new ApiResponse<Classroom> { success = true, isSuccess = true, statusCode = 201, data = classroom, message = "Classroom created" });
        }
        #endregion
    }

    public record CreateCollegeDto(string Name, string Code, string? Address, string? ContactEmail, string? Phone, string? LogoUrl);
    public record CreateBranchDto(Guid ProgramId, string Name, string Code, string? Description);
    public record CreateAcademicYearDto(string YearName, DateTime StartDate, DateTime EndDate, bool IsCurrent);
    public record CreateSemesterDto(Guid AcademicYearId, Guid ProgramId, int SemesterNumber, string Name, DateTime StartDate, DateTime EndDate);
    public record CreateSubjectDto(Guid DepartmentId, Guid ProgramId, string SubjectName, string Code, int Credits, string SubjectType, Guid? SemesterId);
    public record CreateBuildingDto(string Name, string Code, int FloorsCount, Guid? CollegeId);
    public record CreateClassroomDto(Guid BuildingId, string RoomNumber, int Capacity, string RoomType, string? AmenitiesJson);
}
