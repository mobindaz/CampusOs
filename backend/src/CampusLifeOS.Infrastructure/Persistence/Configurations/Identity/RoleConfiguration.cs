using System;
using CampusLifeOS.Domain.Entities.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Identity
{
    public class RoleConfiguration : IEntityTypeConfiguration<Role>
    {
        public void Configure(EntityTypeBuilder<Role> builder)
        {
            builder.ToTable("roles");

            builder.HasKey(r => r.Id);

            builder.Property(r => r.Name).IsRequired().HasMaxLength(100);
            builder.HasIndex(r => r.Name).IsUnique();
            builder.Property(r => r.Description).HasMaxLength(500);

            builder.Ignore(r => r.DomainEvents);
            
            // Note: Seed data might be handled in a separate DbSeeder, but we could add it here if needed.
        }
    }
}
