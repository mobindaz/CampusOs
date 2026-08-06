using System;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface ITenantService
    {
        Guid CollegeId { get; }
        string CollegeName { get; }
        Task<Guid> GetActiveCollegeIdAsync(CancellationToken cancellationToken = default);
        void SetTenant(Guid collegeId, string collegeName);
    }
}
