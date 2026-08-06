using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace CampusLifeOS.Infrastructure.Services
{
    public class DataFilterService : IDataFilterService
    {
        private readonly ICurrentUserService _currentUserService;
        private readonly ApplicationDbContext _dbContext;

        public DataFilterService(ICurrentUserService currentUserService, ApplicationDbContext dbContext)
        {
            _currentUserService = currentUserService;
            _dbContext = dbContext;
        }

        public async Task<Guid?> GetCurrentCollegeIdAsync(CancellationToken cancellationToken = default)
        {
            var firstCollege = await _dbContext.Colleges.AsNoTracking().FirstOrDefaultAsync(c => c.IsActive, cancellationToken);
            return firstCollege?.Id;
        }

        public async Task<List<Guid>> GetUserDepartmentIdsAsync(CancellationToken cancellationToken = default)
        {
            var userId = _currentUserService.UserId;
            if (!userId.HasValue) return new List<Guid>();

            // Fetch explicitly mapped user departments
            var mappedDeptIds = await _dbContext.UserDepartments
                .AsNoTracking()
                .Where(ud => ud.UserId == userId.Value)
                .Select(ud => ud.DepartmentId)
                .ToListAsync(cancellationToken);

            if (mappedDeptIds.Any()) return mappedDeptIds;

            // Check student department link
            var studentDeptId = await _dbContext.Students
                .AsNoTracking()
                .Where(s => s.UserId == userId.Value)
                .Select(s => (Guid?)s.DepartmentId)
                .FirstOrDefaultAsync(cancellationToken);

            if (studentDeptId.HasValue) return new List<Guid> { studentDeptId.Value };

            // Check teacher department link
            var teacherDeptId = await _dbContext.Teachers
                .AsNoTracking()
                .Where(t => t.UserId == userId.Value)
                .Select(t => (Guid?)t.DepartmentId)
                .FirstOrDefaultAsync(cancellationToken);

            if (teacherDeptId.HasValue) return new List<Guid> { teacherDeptId.Value };

            return new List<Guid>();
        }

        public async Task<bool> IsGlobalAdminAsync(CancellationToken cancellationToken = default)
        {
            var role = _currentUserService.Role;
            if (string.IsNullOrEmpty(role)) return false;

            var normalizedRole = role.ToLowerInvariant();
            return normalizedRole == "superadmin" || normalizedRole == "super admin" || normalizedRole == "admin" || normalizedRole == "principal";
        }

        public async Task<bool> IsDepartmentAdminOrHODAsync(Guid departmentId, CancellationToken cancellationToken = default)
        {
            if (await IsGlobalAdminAsync(cancellationToken)) return true;

            var userDeptIds = await GetUserDepartmentIdsAsync(cancellationToken);
            return userDeptIds.Contains(departmentId);
        }

        public Expression<Func<TEntity, bool>> GetDepartmentScopeFilter<TEntity>(string departmentIdProperty = "DepartmentId") where TEntity : class
        {
            var parameter = Expression.Parameter(typeof(TEntity), "e");
            var property = typeof(TEntity).GetProperty(departmentIdProperty, BindingFlags.Public | BindingFlags.Instance);

            if (property == null)
            {
                // Always true if entity doesn't have department scope property
                return Expression.Lambda<Func<TEntity, bool>>(Expression.Constant(true), parameter);
            }

            // Global admins bypass department scoping
            if (IsGlobalAdminAsync().GetAwaiter().GetResult())
            {
                return Expression.Lambda<Func<TEntity, bool>>(Expression.Constant(true), parameter);
            }

            var deptIds = GetUserDepartmentIdsAsync().GetAwaiter().GetResult();
            if (!deptIds.Any())
            {
                return Expression.Lambda<Func<TEntity, bool>>(Expression.Constant(true), parameter);
            }

            var propertyAccess = Expression.Property(parameter, property);
            var containsMethod = typeof(List<Guid>).GetMethod("Contains", new[] { typeof(Guid) });
            var body = Expression.Call(Expression.Constant(deptIds), containsMethod!, propertyAccess);

            return Expression.Lambda<Func<TEntity, bool>>(body, parameter);
        }
    }
}
