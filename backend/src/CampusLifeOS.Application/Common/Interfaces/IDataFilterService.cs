using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface IDataFilterService
    {
        Task<Guid?> GetCurrentCollegeIdAsync(CancellationToken cancellationToken = default);
        Task<List<Guid>> GetUserDepartmentIdsAsync(CancellationToken cancellationToken = default);
        Task<bool> IsGlobalAdminAsync(CancellationToken cancellationToken = default);
        Task<bool> IsDepartmentAdminOrHODAsync(Guid departmentId, CancellationToken cancellationToken = default);
        
        // Dynamic Data Scoping Expressions
        Expression<Func<TEntity, bool>> GetDepartmentScopeFilter<TEntity>(string departmentIdProperty = "DepartmentId") where TEntity : class;
    }
}
