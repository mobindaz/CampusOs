using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Models;
using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Domain.Interfaces;

public interface IStudentPlacementApplicationRepository
{
    Task<StudentPlacementApplication?> GetByIdAsync(Guid id, CancellationToken cancellationToken);
    Task<StudentPlacementApplication?> GetByStudentAndDriveAsync(Guid studentId, Guid driveId, CancellationToken cancellationToken);
    Task<(IReadOnlyList<StudentPlacementApplication> Items, int TotalCount)> GetAllAsync(ApplicationSearchParams searchParams, CancellationToken cancellationToken);
    Task<IReadOnlyList<StudentPlacementApplication>> GetStudentApplicationsAsync(Guid studentId, CancellationToken cancellationToken);
    Task AddAsync(StudentPlacementApplication app, CancellationToken cancellationToken);
    Task UpdateAsync(StudentPlacementApplication app, CancellationToken cancellationToken);
    Task<PlacementStatsModel> GetStatsAsync(CancellationToken cancellationToken);
}
