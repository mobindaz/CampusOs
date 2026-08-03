using System;

namespace CampusLifeOS.Application.Common.Interfaces
{
    public interface IDateTimeService
    {
        DateTime UtcNow { get; }
    }
}
