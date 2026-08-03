using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class StudentPlacementApplicationRepository(DbContext context) : IStudentPlacementApplicationRepository
{
    public async Task<StudentPlacementApplication?> GetByIdAsync(Guid id, CancellationToken ct) => await context.Set<StudentPlacementApplication>().FindAsync([id], ct);
    public async Task<StudentPlacementApplication?> GetByStudentAndDriveAsync(Guid studentId, Guid driveId, CancellationToken ct) => await context.Set<StudentPlacementApplication>().FirstOrDefaultAsync(a => a.StudentId == studentId && a.PlacementDriveId == driveId, ct);
    
    public async Task<(IReadOnlyList<StudentPlacementApplication> Items, int TotalCount)> GetAllAsync(ApplicationSearchParams p, CancellationToken ct)
    {
        var q = context.Set<StudentPlacementApplication>().AsQueryable();
        var total = await q.CountAsync(ct);
        var items = await q.Skip((p.PageNumber - 1) * p.PageSize).Take(p.PageSize).ToListAsync(ct);
        return (items, total);
    }
    
    public async Task<IReadOnlyList<StudentPlacementApplication>> GetStudentApplicationsAsync(Guid studentId, CancellationToken ct) => await context.Set<StudentPlacementApplication>().Where(a => a.StudentId == studentId).ToListAsync(ct);
    
    public async Task AddAsync(StudentPlacementApplication app, CancellationToken ct) => await context.Set<StudentPlacementApplication>().AddAsync(app, ct);
    public Task UpdateAsync(StudentPlacementApplication app, CancellationToken ct) { context.Set<StudentPlacementApplication>().Update(app); return Task.CompletedTask; }
    
    public async Task<PlacementStatsModel> GetStatsAsync(CancellationToken ct)
    {
        var drives = await context.Set<PlacementDrive>().CountAsync(ct);
        var apps = await context.Set<StudentPlacementApplication>().CountAsync(ct);
        var selected = await context.Set<StudentPlacementApplication>().Where(a => a.Status == ApplicationStatus.Selected).ToListAsync(ct);
        var highest = selected.Count > 0 ? selected.Max(a => a.SelectedCTC ?? 0) : 0;
        var avg = selected.Count > 0 ? selected.Average(a => a.SelectedCTC ?? 0) : 0;
        return new PlacementStatsModel(drives, apps, selected.Count, highest, avg, 0, new Dictionary<string, double>());
    }
}
