using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Infrastructure.Persistence.Repositories;
using CampusLifeOS.Infrastructure.Services.Export;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace CampusLifeOS.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        // Existing registrations assumed:
        // services.AddScoped<IUserRepository, UserRepository>();
        // services.AddScoped<IRefreshTokenRepository, RefreshTokenRepository>();
        // services.AddScoped<IUnitOfWork, UnitOfWork>();
        // services.AddScoped<IJwtTokenService, JwtTokenService>();
        // services.AddScoped<IPasswordHasherService, PasswordHasherService>();
        // services.AddScoped<ICurrentUserService, CurrentUserService>();
        // services.AddScoped<IEmailService, EmailService>();
        // services.AddScoped<IDateTimeService, DateTimeService>();
        
        // New Student Module registrations:
        services.AddScoped<IStudentRepository, StudentRepository>();
        services.AddScoped<IStudentDocumentRepository, StudentDocumentRepository>();
        services.AddScoped<ITeacherRepository, TeacherRepository>();
        services.AddScoped<ITeacherDocumentRepository, TeacherDocumentRepository>();
        services.AddScoped<IAttendanceRepository, AttendanceRepository>();
        services.AddScoped<IBookRepository, BookRepository>();
        services.AddScoped<IBookIssueRepository, BookIssueRepository>();
        services.AddScoped<IExamRepository, ExamRepository>();
        services.AddScoped<IExamResultRepository, ExamResultRepository>();
        services.AddScoped<IFeeStructureRepository, FeeStructureRepository>();
        services.AddScoped<IFeeInvoiceRepository, FeeInvoiceRepository>();
        services.AddScoped<IFeePaymentRepository, FeePaymentRepository>();
        services.AddScoped<ICompanyRepository, CompanyRepository>();
        services.AddScoped<IPlacementDriveRepository, PlacementDriveRepository>();
        services.AddScoped<IStudentPlacementApplicationRepository, StudentPlacementApplicationRepository>();
        services.AddScoped<IComplaintRepository, ComplaintRepository>();
        services.AddScoped<IComplaintCommentRepository, ComplaintCommentRepository>();
        services.AddScoped<IMarketplaceItemRepository, MarketplaceItemRepository>();
        services.AddScoped<IMarketplaceInquiryRepository, MarketplaceInquiryRepository>();
        services.AddScoped<IBusRouteRepository, BusRouteRepository>();
        services.AddScoped<IBusPassRepository, BusPassRepository>();
        services.AddScoped<IHostelBlockRepository, HostelBlockRepository>();
        services.AddScoped<IHostelRoomRepository, HostelRoomRepository>();
        services.AddScoped<IRoomAllocationRepository, RoomAllocationRepository>();
        services.AddScoped<IDepartmentRepository, DepartmentRepository>();
        services.AddScoped<ICourseProgramRepository, CourseProgramRepository>();
        services.AddScoped<ICampusEventRepository, CampusEventRepository>();
        services.AddScoped<IEventRegistrationRepository, EventRegistrationRepository>();
        services.AddScoped<INotificationRepository, NotificationRepository>();
        services.AddScoped<INotificationRecipientRepository, NotificationRecipientRepository>();
        services.AddScoped<INotificationTemplateRepository, NotificationTemplateRepository>();
        services.AddScoped<ITCApplicationRepository, TCApplicationRepository>();
        services.AddScoped<ITCWorkflowConfigRepository, TCWorkflowConfigRepository>();
        services.AddScoped<IAnalyticsRepository, AnalyticsRepository>();
        services.AddScoped<ISystemSettingRepository, SystemSettingRepository>();
        services.AddScoped<IAuditLogRepository, AuditLogRepository>();
        services.AddScoped<IExcelExportService, ExcelExportService>();
        services.AddScoped<IPdfExportService, PdfExportService>();

        return services;
    }
}
