using System;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Entities.Identity;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Persistence
{
    public class ApplicationDbContext : DbContext
    {
        private readonly ICurrentUserService _currentUserService;
        private readonly IPublisher _publisher;

        public ApplicationDbContext(
            DbContextOptions<ApplicationDbContext> options,
            ICurrentUserService currentUserService,
            IPublisher publisher) : base(options)
        {
            _currentUserService = currentUserService;
            _publisher = publisher;
        }

        public DbSet<User> Users => Set<User>();
        public DbSet<Role> Roles => Set<Role>();
        public DbSet<Permission> Permissions => Set<Permission>();
        public DbSet<RolePermission> RolePermissions => Set<RolePermission>();
        public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
        public DbSet<CampusLifeOS.Domain.Entities.Students.Student> Students => Set<CampusLifeOS.Domain.Entities.Students.Student>();
        public DbSet<CampusLifeOS.Domain.Entities.Students.StudentDocument> StudentDocuments => Set<CampusLifeOS.Domain.Entities.Students.StudentDocument>();
        public DbSet<CampusLifeOS.Domain.Entities.Teachers.Teacher> Teachers => Set<CampusLifeOS.Domain.Entities.Teachers.Teacher>();
        public DbSet<CampusLifeOS.Domain.Entities.Teachers.TeacherSubject> TeacherSubjects => Set<CampusLifeOS.Domain.Entities.Teachers.TeacherSubject>();
        public DbSet<CampusLifeOS.Domain.Entities.Teachers.TeacherDocument> TeacherDocuments => Set<CampusLifeOS.Domain.Entities.Teachers.TeacherDocument>();
        public DbSet<CampusLifeOS.Domain.Entities.Attendance.AttendanceRecord> AttendanceRecords => Set<CampusLifeOS.Domain.Entities.Attendance.AttendanceRecord>();
        public DbSet<CampusLifeOS.Domain.Entities.Library.Book> Books => Set<CampusLifeOS.Domain.Entities.Library.Book>();
        public DbSet<CampusLifeOS.Domain.Entities.Library.BookIssue> BookIssues => Set<CampusLifeOS.Domain.Entities.Library.BookIssue>();
        public DbSet<CampusLifeOS.Domain.Entities.Exams.Exam> Exams => Set<CampusLifeOS.Domain.Entities.Exams.Exam>();
        public DbSet<CampusLifeOS.Domain.Entities.Exams.ExamResult> ExamResults => Set<CampusLifeOS.Domain.Entities.Exams.ExamResult>();
        public DbSet<CampusLifeOS.Domain.Entities.Fees.FeeStructure> FeeStructures => Set<CampusLifeOS.Domain.Entities.Fees.FeeStructure>();
        public DbSet<CampusLifeOS.Domain.Entities.Fees.FeeInvoice> FeeInvoices => Set<CampusLifeOS.Domain.Entities.Fees.FeeInvoice>();
        public DbSet<CampusLifeOS.Domain.Entities.Fees.FeePayment> FeePayments => Set<CampusLifeOS.Domain.Entities.Fees.FeePayment>();
        public DbSet<CampusLifeOS.Domain.Entities.Placement.Company> Companies => Set<CampusLifeOS.Domain.Entities.Placement.Company>();
        public DbSet<CampusLifeOS.Domain.Entities.Placement.PlacementDrive> PlacementDrives => Set<CampusLifeOS.Domain.Entities.Placement.PlacementDrive>();
        public DbSet<CampusLifeOS.Domain.Entities.Placement.StudentPlacementApplication> StudentPlacementApplications => Set<CampusLifeOS.Domain.Entities.Placement.StudentPlacementApplication>();
        public DbSet<CampusLifeOS.Domain.Entities.Complaints.Complaint> Complaints => Set<CampusLifeOS.Domain.Entities.Complaints.Complaint>();
        public DbSet<CampusLifeOS.Domain.Entities.Complaints.ComplaintComment> ComplaintComments => Set<CampusLifeOS.Domain.Entities.Complaints.ComplaintComment>();
        public DbSet<CampusLifeOS.Domain.Entities.Marketplace.MarketplaceItem> MarketplaceItems => Set<CampusLifeOS.Domain.Entities.Marketplace.MarketplaceItem>();
        public DbSet<CampusLifeOS.Domain.Entities.Marketplace.MarketplaceInquiry> MarketplaceInquiries => Set<CampusLifeOS.Domain.Entities.Marketplace.MarketplaceInquiry>();
        public DbSet<CampusLifeOS.Domain.Entities.Transport.BusRoute> BusRoutes => Set<CampusLifeOS.Domain.Entities.Transport.BusRoute>();
        public DbSet<CampusLifeOS.Domain.Entities.Transport.BusPass> BusPasses => Set<CampusLifeOS.Domain.Entities.Transport.BusPass>();
        public DbSet<CampusLifeOS.Domain.Entities.Hostel.HostelBlock> HostelBlocks => Set<CampusLifeOS.Domain.Entities.Hostel.HostelBlock>();
        public DbSet<CampusLifeOS.Domain.Entities.Hostel.HostelRoom> HostelRooms => Set<CampusLifeOS.Domain.Entities.Hostel.HostelRoom>();
        public DbSet<CampusLifeOS.Domain.Entities.Hostel.RoomAllocation> RoomAllocations => Set<CampusLifeOS.Domain.Entities.Hostel.RoomAllocation>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Department> Departments => Set<CampusLifeOS.Domain.Entities.Departments.Department>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.CourseProgram> CoursePrograms => Set<CampusLifeOS.Domain.Entities.Departments.CourseProgram>();
        public DbSet<CampusLifeOS.Domain.Entities.Events.CampusEvent> CampusEvents => Set<CampusLifeOS.Domain.Entities.Events.CampusEvent>();
        public DbSet<CampusLifeOS.Domain.Entities.Events.EventRegistration> EventRegistrations => Set<CampusLifeOS.Domain.Entities.Events.EventRegistration>();
        public DbSet<CampusLifeOS.Domain.Entities.Notifications.Notification> Notifications => Set<CampusLifeOS.Domain.Entities.Notifications.Notification>();
        public DbSet<CampusLifeOS.Domain.Entities.Notifications.NotificationRecipient> NotificationRecipients => Set<CampusLifeOS.Domain.Entities.Notifications.NotificationRecipient>();
        public DbSet<CampusLifeOS.Domain.Entities.Notifications.NotificationTemplate> NotificationTemplates => Set<CampusLifeOS.Domain.Entities.Notifications.NotificationTemplate>();
        public DbSet<CampusLifeOS.Domain.Entities.TC.TCApplication> TCApplications => Set<CampusLifeOS.Domain.Entities.TC.TCApplication>();
        public DbSet<CampusLifeOS.Domain.Entities.TC.TCClearanceStage> TCClearanceStages => Set<CampusLifeOS.Domain.Entities.TC.TCClearanceStage>();
        public DbSet<CampusLifeOS.Domain.Entities.TC.TCDue> TCDues => Set<CampusLifeOS.Domain.Entities.TC.TCDue>();
        public DbSet<CampusLifeOS.Domain.Entities.TC.TCWorkflowConfig> TCWorkflowConfigs => Set<CampusLifeOS.Domain.Entities.TC.TCWorkflowConfig>();
        public DbSet<CampusLifeOS.Domain.Entities.TC.TCHistoryLog> TCHistoryLogs => Set<CampusLifeOS.Domain.Entities.TC.TCHistoryLog>();
        public DbSet<CampusLifeOS.Domain.Entities.Admin.SystemSetting> SystemSettings => Set<CampusLifeOS.Domain.Entities.Admin.SystemSetting>();
        public DbSet<CampusLifeOS.Domain.Entities.Admin.AuditLog> AuditLogs => Set<CampusLifeOS.Domain.Entities.Admin.AuditLog>();
        public DbSet<CampusLifeOS.Domain.Entities.Admin.ExcelMappingTemplate> ExcelMappingTemplates => Set<CampusLifeOS.Domain.Entities.Admin.ExcelMappingTemplate>();

        // Enterprise Organizational Hierarchy & Dynamic Role / Menu DbSets
        public DbSet<CampusLifeOS.Domain.Entities.Departments.College> Colleges => Set<CampusLifeOS.Domain.Entities.Departments.College>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Branch> Branches => Set<CampusLifeOS.Domain.Entities.Departments.Branch>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.AcademicYear> AcademicYears => Set<CampusLifeOS.Domain.Entities.Departments.AcademicYear>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Semester> Semesters => Set<CampusLifeOS.Domain.Entities.Departments.Semester>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Batch> Batches => Set<CampusLifeOS.Domain.Entities.Departments.Batch>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Section> Sections => Set<CampusLifeOS.Domain.Entities.Departments.Section>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Subject> Subjects => Set<CampusLifeOS.Domain.Entities.Departments.Subject>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Building> Buildings => Set<CampusLifeOS.Domain.Entities.Departments.Building>();
        public DbSet<CampusLifeOS.Domain.Entities.Departments.Classroom> Classrooms => Set<CampusLifeOS.Domain.Entities.Departments.Classroom>();
        public DbSet<UserDepartment> UserDepartments => Set<UserDepartment>();
        public DbSet<MenuItem> MenuItems => Set<MenuItem>();
        public DbSet<RoleMenuAccess> RoleMenuAccesses => Set<RoleMenuAccess>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());
            
            // Global query filters for soft delete
            modelBuilder.Entity<User>().HasQueryFilter(x => !x.IsDeleted);

            base.OnModelCreating(modelBuilder);
        }

        public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            foreach (var entry in ChangeTracker.Entries<BaseEntity>())
            {
                switch (entry.State)
                {
                    case EntityState.Added:
                        entry.Entity.CreatedAt = DateTime.UtcNow;
                        entry.Entity.CreatedBy = _currentUserService.UserId;
                        entry.Entity.UpdatedAt = DateTime.UtcNow;
                        entry.Entity.UpdatedBy = _currentUserService.UserId;
                        break;
                    case EntityState.Modified:
                        entry.Entity.UpdatedAt = DateTime.UtcNow;
                        entry.Entity.UpdatedBy = _currentUserService.UserId;
                        break;
                }
            }

            var result = await base.SaveChangesAsync(cancellationToken);
            await DispatchDomainEventsAsync();

            return result;
        }

        private async Task DispatchDomainEventsAsync()
        {
            var domainEventEntities = ChangeTracker.Entries<BaseEntity>()
                .Select(x => x.Entity)
                .Where(x => x.DomainEvents.Any())
                .ToList();

            var domainEvents = domainEventEntities
                .SelectMany(x => x.DomainEvents)
                .ToList();

            domainEventEntities.ForEach(entity => entity.ClearDomainEvents());

            foreach (var domainEvent in domainEvents)
            {
                await _publisher.Publish(domainEvent);
            }
        }
    }
}
