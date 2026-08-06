using System;

namespace CampusLifeOS.Domain.Common
{
    public interface IMultiTenantEntity
    {
        Guid CollegeId { get; set; }
    }
}
