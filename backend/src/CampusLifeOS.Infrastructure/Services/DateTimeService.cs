using System;
using CampusLifeOS.Application.Common.Interfaces;

namespace CampusLifeOS.Infrastructure.Services
{
    public class DateTimeService : IDateTimeService
    {
        public DateTime UtcNow => DateTime.UtcNow;
    }
}
