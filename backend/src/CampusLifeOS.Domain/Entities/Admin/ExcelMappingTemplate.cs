using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Admin
{
    public class ExcelMappingTemplate : AuditableEntity
    {
        public string TemplateName { get; private set; } = string.Empty;
        public string TargetEntity { get; private set; } = string.Empty; // "Student" | "Teacher" | "Subject" | "Department"
        public string MappingsJson { get; private set; } = string.Empty; // Mapping configuration: { "Excel Header": "DatabaseProperty" }
        public Guid? DefaultRoleId { get; private set; }
        public Guid? DefaultDepartmentId { get; private set; }
        public bool IsActive { get; private set; } = true;

        private ExcelMappingTemplate() { }

        public static ExcelMappingTemplate Create(
            string templateName,
            string targetEntity,
            string mappingsJson,
            Guid? defaultRoleId = null,
            Guid? defaultDepartmentId = null)
        {
            return new ExcelMappingTemplate
            {
                Id = Guid.NewGuid(),
                TemplateName = templateName,
                TargetEntity = targetEntity,
                MappingsJson = mappingsJson,
                DefaultRoleId = defaultRoleId,
                DefaultDepartmentId = defaultDepartmentId,
                IsActive = true
            };
        }

        public void Update(string templateName, string mappingsJson, Guid? defaultRoleId, Guid? defaultDepartmentId, bool isActive)
        {
            TemplateName = templateName;
            MappingsJson = mappingsJson;
            DefaultRoleId = defaultRoleId;
            DefaultDepartmentId = defaultDepartmentId;
            IsActive = isActive;
        }
    }
}
