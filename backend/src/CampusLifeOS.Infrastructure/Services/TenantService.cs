using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using Microsoft.AspNetCore.Http;

namespace CampusLifeOS.Infrastructure.Services
{
    public class TenantService : ITenantService
    {
        private static readonly Guid DefaultCollegeId = Guid.Parse("11111111-1111-1111-1111-111111111111");
        private readonly IHttpContextAccessor _httpContextAccessor;

        public Guid CollegeId { get; private set; } = DefaultCollegeId;
        public string CollegeName { get; private set; } = "Main University Campus";

        public TenantService(IHttpContextAccessor httpContextAccessor)
        {
            _httpContextAccessor = httpContextAccessor;

            var httpContext = _httpContextAccessor.HttpContext;
            if (httpContext != null)
            {
                // 1. Resolve from HTTP Header X-College-Id
                if (httpContext.Request.Headers.TryGetValue("X-College-Id", out var headerValue) && Guid.TryParse(headerValue, out var parsedHeaderId))
                {
                    CollegeId = parsedHeaderId;
                    return;
                }

                // 2. Resolve from JWT Claim college_id
                var collegeClaim = httpContext.User?.Claims?.FirstOrDefault(c => c.Type == "college_id" || c.Type == "CollegeId")?.Value;
                if (!string.IsNullOrEmpty(collegeClaim) && Guid.TryParse(collegeClaim, out var parsedClaimId))
                {
                    CollegeId = parsedClaimId;
                    return;
                }
            }
        }

        public Task<Guid> GetActiveCollegeIdAsync(CancellationToken cancellationToken = default)
        {
            return Task.FromResult(CollegeId);
        }

        public void SetTenant(Guid collegeId, string collegeName)
        {
            CollegeId = collegeId;
            CollegeName = collegeName;
        }
    }
}
