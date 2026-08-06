using System;
using System.Collections.Generic;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class College : AuditableEntity
    {
        public string Name { get; private set; } = string.Empty;
        public string Code { get; private set; } = string.Empty;
        public string? Address { get; private set; }
        public string? ContactEmail { get; private set; }
        public string? Phone { get; private set; }
        public string? LogoUrl { get; private set; }
        public bool IsActive { get; private set; } = true;

        public virtual ICollection<Department> Departments { get; private set; } = new List<Department>();
        public virtual ICollection<Building> Buildings { get; private set; } = new List<Building>();

        private College() { }

        public static College Create(string name, string code, string? address = null, string? contactEmail = null, string? phone = null, string? logoUrl = null)
        {
            return new College
            {
                Id = Guid.NewGuid(),
                Name = name,
                Code = code.ToUpperInvariant(),
                Address = address,
                ContactEmail = contactEmail,
                Phone = phone,
                LogoUrl = logoUrl,
                IsActive = true
            };
        }

        public void Update(string name, string code, string? address, string? contactEmail, string? phone, string? logoUrl, bool isActive)
        {
            Name = name;
            Code = code.ToUpperInvariant();
            Address = address;
            ContactEmail = contactEmail;
            Phone = phone;
            LogoUrl = logoUrl;
            IsActive = isActive;
        }
    }
}
