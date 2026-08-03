using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using System.Collections.Generic;
using System;

namespace CampusLifeOS.Domain.Entities.Placement;

public class Company : AuditableEntity
{
    public string Name { get; private set; } = string.Empty;
    public string Website { get; private set; } = string.Empty;
    public string Industry { get; private set; } = string.Empty;
    public CompanyTier CompanyTier { get; private set; }
    public string ContactPersonName { get; private set; } = string.Empty;
    public string ContactEmail { get; private set; } = string.Empty;
    public string ContactPhone { get; private set; } = string.Empty;
    public string Address { get; private set; } = string.Empty;
    public string? LogoUrl { get; private set; }
    
    public ICollection<PlacementDrive> Drives { get; private set; } = new List<PlacementDrive>();

    private Company() { }
    
    public static Company Create(string name, string website, string industry, CompanyTier companyTier, string contactPersonName, string contactEmail, string contactPhone, string address, string? logoUrl = null)
    {
        return new Company { Id = Guid.NewGuid(), Name = name, Website = website, Industry = industry, CompanyTier = companyTier, ContactPersonName = contactPersonName, ContactEmail = contactEmail, ContactPhone = contactPhone, Address = address, LogoUrl = logoUrl };
    }
    
    public void Update(string name, string website, string industry, CompanyTier companyTier, string contactPersonName, string contactEmail, string contactPhone, string address, string? logoUrl = null)
    {
        Name = name; Website = website; Industry = industry; CompanyTier = companyTier; ContactPersonName = contactPersonName; ContactEmail = contactEmail; ContactPhone = contactPhone; Address = address; LogoUrl = logoUrl;
    }
}
