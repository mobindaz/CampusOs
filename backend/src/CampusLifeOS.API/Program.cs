using System.Threading.Tasks;
using CampusLifeOS.API.Authentication;
using CampusLifeOS.API.Extensions;
using CampusLifeOS.API.Middleware;
using CampusLifeOS.Application;
using CampusLifeOS.Infrastructure;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Serilog;

namespace CampusLifeOS.API
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Configure Serilog
            builder.Host.UseSerilog((context, loggerConfiguration) => loggerConfiguration
                .ReadFrom.Configuration(context.Configuration));

            // Add layers
            builder.Services.AddApplication();
            builder.Services.AddInfrastructure(builder.Configuration);

            // Add Auth
            builder.Services.AddJwtBearerAuthentication(builder.Configuration);

            // Add Controllers & Swagger
            builder.Services.AddControllers();
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerWithJwt();
            
            // Add CORS
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("DefaultCorsPolicy", policy =>
                {
                    policy.WithOrigins(builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? new[] { "*" })
                          .AllowAnyMethod()
                          .AllowAnyHeader()
                          .AllowCredentials(); // needed for cookies
                });
            });

            // Add HealthChecks
            builder.Services.AddHealthChecks();

            var app = builder.Build();

            // Pipeline configuration
            app.UseMiddleware<ExceptionHandlingMiddleware>();
            app.UseMiddleware<CorrelationIdMiddleware>();
            app.UseMiddleware<RateLimitingMiddleware>();

            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseHttpsRedirection();
            app.UseCors("DefaultCorsPolicy");

            app.UseAuthentication();
            app.UseAuthorization();

            app.MapControllers();
            app.MapHealthChecks("/health");

            // Normally, EF migrations/seed would be handled here in a robust way
            // using scope = app.Services.CreateScope();
            // ... apply migrations ...

            await app.RunAsync();
        }
    }
}
