import os

base = r"C:\Users\user\.gemini\antigravity\scratch\CampusLifeOS\backend\src"

files = {
    # DTOs
    r"CampusLifeOS.Application\Features\Hostel\DTOs\CreateHostelBlockDto.cs": """using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record CreateHostelBlockDto(
    string BlockName,
    string BlockCode,
    HostelType HostelType,
    string WardenName,
    string WardenPhone,
    string WardenEmail,
    int TotalFloors,
    int TotalRooms,
    int TotalCapacity,
    string Address
);""",
    r"CampusLifeOS.Application\Features\Hostel\DTOs\CreateHostelRoomDto.cs": """using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record CreateHostelRoomDto(
    Guid HostelBlockId,
    string BlockName,
    string RoomNumber,
    int Floor,
    RoomType RoomType,
    int Capacity,
    decimal MonthlyRent,
    bool HasAC,
    bool HasAttachedBathroom
);""",
    r"CampusLifeOS.Application\Features\Hostel\DTOs\AllocateRoomDto.cs": """namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record AllocateRoomDto(
    Guid StudentId,
    string StudentEnrollmentNumber,
    string StudentName,
    string StudentEmail,
    string StudentDepartment,
    Guid HostelBlockId,
    string BlockName,
    Guid HostelRoomId,
    string RoomNumber,
    int BedNumber,
    DateOnly AllocatedFrom,
    DateOnly AllocatedTo,
    decimal MonthlyRent,
    bool FeePaid
);""",
    r"CampusLifeOS.Application\Features\Hostel\DTOs\HostelStatsDto.cs": """namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record HostelStatsDto(
    int TotalBlocks,
    int TotalBeds,
    int OccupiedBeds,
    int AvailableBeds,
    double OccupancyRatePercentage,
    decimal MonthlyRevenue,
    Dictionary<string, double> BlockOccupancies
);""",
    r"CampusLifeOS.Application\Features\Hostel\DTOs\HostelExportDto.cs": """namespace CampusLifeOS.Application.Features.Hostel.DTOs;

public record HostelExportDto(
    string AllocationNumber,
    string StudentName,
    string StudentEnrollmentNumber,
    string BlockName,
    string RoomNumber,
    int BedNumber,
    DateOnly AllocatedFrom,
    DateOnly AllocatedTo,
    decimal MonthlyRent,
    string Status
);""",
    
    # Commands
    r"CampusLifeOS.Application\Features\Hostel\Commands\CreateHostelBlock\CreateHostelBlockCommand.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelBlock;

public record CreateHostelBlockCommand(CreateHostelBlockDto Data) : IRequest<Result<HostelBlockDto>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\CreateHostelBlock\CreateHostelBlockCommandHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelBlock;

public class CreateHostelBlockCommandHandler(IHostelBlockRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<CreateHostelBlockCommand, Result<HostelBlockDto>>
{
    public async Task<Result<HostelBlockDto>> Handle(CreateHostelBlockCommand request, CancellationToken cancellationToken)
    {
        var block = HostelBlock.Create(
            request.Data.BlockName, request.Data.BlockCode, request.Data.HostelType,
            request.Data.WardenName, request.Data.WardenPhone, request.Data.WardenEmail,
            request.Data.TotalFloors, request.Data.TotalRooms, request.Data.TotalCapacity, request.Data.Address);
        
        await repository.AddAsync(block, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        return Result<HostelBlockDto>.Success(new HostelBlockDto(
            block.Id, block.BlockName, block.BlockCode, block.HostelType, block.HostelType.ToString(),
            block.WardenName, block.WardenPhone, block.WardenEmail, block.TotalFloors, block.TotalRooms,
            block.TotalCapacity, block.OccupiedBeds, block.Address));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\CreateHostelRoom\CreateHostelRoomCommand.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelRoom;

public record CreateHostelRoomCommand(CreateHostelRoomDto Data) : IRequest<Result<HostelRoomDto>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\CreateHostelRoom\CreateHostelRoomCommandHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelRoom;

public class CreateHostelRoomCommandHandler(IHostelRoomRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<CreateHostelRoomCommand, Result<HostelRoomDto>>
{
    public async Task<Result<HostelRoomDto>> Handle(CreateHostelRoomCommand request, CancellationToken cancellationToken)
    {
        var room = HostelRoom.Create(
            request.Data.HostelBlockId, request.Data.BlockName, request.Data.RoomNumber,
            request.Data.Floor, request.Data.RoomType, request.Data.Capacity,
            request.Data.MonthlyRent, request.Data.HasAC, request.Data.HasAttachedBathroom);
        
        await repository.AddAsync(room, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        return Result<HostelRoomDto>.Success(new HostelRoomDto(
            room.Id, room.HostelBlockId, room.BlockName, room.RoomNumber, room.Floor,
            room.RoomType, room.RoomType.ToString(), room.Capacity, room.OccupiedCount,
            room.MonthlyRent, room.Status, room.Status.ToString(), room.HasAC, room.HasAttachedBathroom));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\AllocateRoom\AllocateRoomCommand.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Commands.AllocateRoom;

public record AllocateRoomCommand(AllocateRoomDto Data) : IRequest<Result<RoomAllocationDto>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\AllocateRoom\AllocateRoomCommandHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.AllocateRoom;

public class AllocateRoomCommandHandler(IRoomAllocationRepository allocationRepository, IHostelRoomRepository roomRepository, IHostelBlockRepository blockRepository, IUnitOfWork unitOfWork) : IRequestHandler<AllocateRoomCommand, Result<RoomAllocationDto>>
{
    public async Task<Result<RoomAllocationDto>> Handle(AllocateRoomCommand request, CancellationToken cancellationToken)
    {
        var allocNo = await allocationRepository.GetNextAllocationNumberAsync(DateTime.UtcNow.Year, cancellationToken);
        var room = await roomRepository.GetByIdAsync(request.Data.HostelRoomId, cancellationToken);
        var block = await blockRepository.GetByIdAsync(request.Data.HostelBlockId, cancellationToken);
        
        if(room == null || block == null) return Result<RoomAllocationDto>.Failure("Room or block not found");
        
        var allocation = RoomAllocation.Create(allocNo, request.Data.StudentId, request.Data.StudentEnrollmentNumber, request.Data.StudentName, request.Data.StudentEmail, request.Data.StudentDepartment, request.Data.HostelBlockId, request.Data.BlockName, request.Data.HostelRoomId, request.Data.RoomNumber, request.Data.BedNumber, request.Data.AllocatedFrom, request.Data.AllocatedTo, request.Data.MonthlyRent, request.Data.FeePaid);
        
        room.IncrementOccupied();
        block.IncrementOccupiedBeds();
        
        await allocationRepository.AddAsync(allocation, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        return Result<RoomAllocationDto>.Success(new RoomAllocationDto(allocation.Id, allocation.AllocationNumber, allocation.StudentId, allocation.StudentEnrollmentNumber, allocation.StudentName, allocation.StudentEmail, allocation.StudentDepartment, allocation.HostelBlockId, allocation.BlockName, allocation.HostelRoomId, allocation.RoomNumber, allocation.BedNumber, allocation.AllocatedFrom, allocation.AllocatedTo, allocation.MonthlyRent, allocation.FeePaid, allocation.Status, allocation.Status.ToString(), allocation.CreatedAt));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\DeallocateRoom\DeallocateRoomCommand.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;

namespace CampusLifeOS.Application.Features.Hostel.Commands.DeallocateRoom;

public record DeallocateRoomCommand(Guid AllocationId) : IRequest<Result>;""",
    r"CampusLifeOS.Application\Features\Hostel\Commands\DeallocateRoom\DeallocateRoomCommandHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Commands.DeallocateRoom;

public class DeallocateRoomCommandHandler(IRoomAllocationRepository allocationRepository, IHostelRoomRepository roomRepository, IHostelBlockRepository blockRepository, IUnitOfWork unitOfWork) : IRequestHandler<DeallocateRoomCommand, Result>
{
    public async Task<Result> Handle(DeallocateRoomCommand request, CancellationToken cancellationToken)
    {
        var alloc = await allocationRepository.GetByIdAsync(request.AllocationId, cancellationToken);
        if(alloc == null) return Result.Failure("Allocation not found");
        
        alloc.Vacate();
        var room = await roomRepository.GetByIdAsync(alloc.HostelRoomId, cancellationToken);
        var block = await blockRepository.GetByIdAsync(alloc.HostelBlockId, cancellationToken);
        
        room?.DecrementOccupied();
        block?.DecrementOccupiedBeds();
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}""",

    # Queries
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetHostelBlocks\GetHostelBlocksQuery.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelBlocks;

public record GetHostelBlocksQuery() : IRequest<Result<IReadOnlyList<HostelBlockDto>>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetHostelBlocks\GetHostelBlocksQueryHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelBlocks;

public class GetHostelBlocksQueryHandler(IHostelBlockRepository repository) : IRequestHandler<GetHostelBlocksQuery, Result<IReadOnlyList<HostelBlockDto>>>
{
    public async Task<Result<IReadOnlyList<HostelBlockDto>>> Handle(GetHostelBlocksQuery request, CancellationToken cancellationToken)
    {
        var blocks = await repository.GetAllAsync(cancellationToken);
        var dtos = blocks.Select(b => new HostelBlockDto(b.Id, b.BlockName, b.BlockCode, b.HostelType, b.HostelType.ToString(), b.WardenName, b.WardenPhone, b.WardenEmail, b.TotalFloors, b.TotalRooms, b.TotalCapacity, b.OccupiedBeds, b.Address)).ToList();
        return Result<IReadOnlyList<HostelBlockDto>>.Success(dtos);
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetHostelRooms\GetHostelRoomsQuery.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelRooms;

public record GetHostelRoomsQuery(HostelRoomSearchParams Params) : IRequest<Result<PaginatedList<HostelRoomDto>>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetHostelRooms\GetHostelRoomsQueryHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelRooms;

public class GetHostelRoomsQueryHandler(IHostelRoomRepository repository) : IRequestHandler<GetHostelRoomsQuery, Result<PaginatedList<HostelRoomDto>>>
{
    public async Task<Result<PaginatedList<HostelRoomDto>>> Handle(GetHostelRoomsQuery request, CancellationToken cancellationToken)
    {
        var (items, count) = await repository.GetAllAsync(request.Params, cancellationToken);
        var dtos = items.Select(r => new HostelRoomDto(r.Id, r.HostelBlockId, r.BlockName, r.RoomNumber, r.Floor, r.RoomType, r.RoomType.ToString(), r.Capacity, r.OccupiedCount, r.MonthlyRent, r.Status, r.Status.ToString(), r.HasAC, r.HasAttachedBathroom)).ToList();
        return Result<PaginatedList<HostelRoomDto>>.Success(new PaginatedList<HostelRoomDto>(dtos, count, request.Params.PageNumber, request.Params.PageSize));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetRoomAllocations\GetRoomAllocationsQuery.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetRoomAllocations;

public record GetRoomAllocationsQuery(RoomAllocationSearchParams Params) : IRequest<Result<PaginatedList<RoomAllocationDto>>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetRoomAllocations\GetRoomAllocationsQueryHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetRoomAllocations;

public class GetRoomAllocationsQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<GetRoomAllocationsQuery, Result<PaginatedList<RoomAllocationDto>>>
{
    public async Task<Result<PaginatedList<RoomAllocationDto>>> Handle(GetRoomAllocationsQuery request, CancellationToken cancellationToken)
    {
        var (items, count) = await repository.GetAllAsync(request.Params, cancellationToken);
        var dtos = items.Select(a => new RoomAllocationDto(a.Id, a.AllocationNumber, a.StudentId, a.StudentEnrollmentNumber, a.StudentName, a.StudentEmail, a.StudentDepartment, a.HostelBlockId, a.BlockName, a.HostelRoomId, a.RoomNumber, a.BedNumber, a.AllocatedFrom, a.AllocatedTo, a.MonthlyRent, a.FeePaid, a.Status, a.Status.ToString(), a.CreatedAt)).ToList();
        return Result<PaginatedList<RoomAllocationDto>>.Success(new PaginatedList<RoomAllocationDto>(dtos, count, request.Params.PageNumber, request.Params.PageSize));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetStudentHostelAllocation\GetStudentHostelAllocationQuery.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetStudentHostelAllocation;

public record GetStudentHostelAllocationQuery(Guid StudentId) : IRequest<Result<RoomAllocationDto>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetStudentHostelAllocation\GetStudentHostelAllocationQueryHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetStudentHostelAllocation;

public class GetStudentHostelAllocationQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<GetStudentHostelAllocationQuery, Result<RoomAllocationDto>>
{
    public async Task<Result<RoomAllocationDto>> Handle(GetStudentHostelAllocationQuery request, CancellationToken cancellationToken)
    {
        var a = await repository.GetByStudentIdAsync(request.StudentId, cancellationToken);
        if(a == null) return Result<RoomAllocationDto>.Failure("No allocation found");
        
        return Result<RoomAllocationDto>.Success(new RoomAllocationDto(a.Id, a.AllocationNumber, a.StudentId, a.StudentEnrollmentNumber, a.StudentName, a.StudentEmail, a.StudentDepartment, a.HostelBlockId, a.BlockName, a.HostelRoomId, a.RoomNumber, a.BedNumber, a.AllocatedFrom, a.AllocatedTo, a.MonthlyRent, a.FeePaid, a.Status, a.Status.ToString(), a.CreatedAt));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetHostelStats\GetHostelStatsQuery.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelStats;

public record GetHostelStatsQuery() : IRequest<Result<HostelStatsDto>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\GetHostelStats\GetHostelStatsQueryHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Hostel.DTOs;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Application.Features.Hostel.Queries.GetHostelStats;

public class GetHostelStatsQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<GetHostelStatsQuery, Result<HostelStatsDto>>
{
    public async Task<Result<HostelStatsDto>> Handle(GetHostelStatsQuery request, CancellationToken cancellationToken)
    {
        var stats = await repository.GetStatsAsync(cancellationToken);
        return Result<HostelStatsDto>.Success(new HostelStatsDto(stats.TotalBlocks, stats.TotalBeds, stats.OccupiedBeds, stats.AvailableBeds, stats.OccupancyRatePercentage, stats.MonthlyRevenue, stats.BlockOccupancies));
    }
}""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\ExportHostelAllocations\ExportHostelAllocationsQuery.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Application.Features.Hostel.Queries.ExportHostelAllocations;

public record ExportHostelAllocationsQuery(string Format, RoomAllocationSearchParams Params) : IRequest<Result<byte[]>>;""",
    r"CampusLifeOS.Application\Features\Hostel\Queries\ExportHostelAllocations\ExportHostelAllocationsQueryHandler.cs": """using MediatR;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using System.Text;

namespace CampusLifeOS.Application.Features.Hostel.Queries.ExportHostelAllocations;

public class ExportHostelAllocationsQueryHandler(IRoomAllocationRepository repository) : IRequestHandler<ExportHostelAllocationsQuery, Result<byte[]>>
{
    public async Task<Result<byte[]>> Handle(ExportHostelAllocationsQuery request, CancellationToken cancellationToken)
    {
        var items = await repository.GetAllForExportAsync(request.Params, cancellationToken);
        var csv = new StringBuilder();
        csv.AppendLine("AllocationNumber,StudentName,RoomNumber,Status");
        foreach(var item in items) csv.AppendLine($"{item.AllocationNumber},{item.StudentName},{item.RoomNumber},{item.Status}");
        return Result<byte[]>.Success(Encoding.UTF8.GetBytes(csv.ToString()));
    }
}""",
    
    # Infrastructure EF Config
    r"CampusLifeOS.Infrastructure\Persistence\Configurations\Hostel\HostelBlockConfiguration.cs": """using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Hostel;

public class HostelBlockConfiguration : IEntityTypeConfiguration<HostelBlock>
{
    public void Configure(EntityTypeBuilder<HostelBlock> builder)
    {
        builder.ToTable("hostel_blocks");
        builder.HasKey(x => x.Id);
        builder.HasIndex(x => x.BlockCode).IsUnique();
        builder.HasQueryFilter(x => !x.IsDeleted);
        builder.HasMany(x => x.Rooms).WithOne(x => x.HostelBlock).HasForeignKey(x => x.HostelBlockId);
    }
}""",
    r"CampusLifeOS.Infrastructure\Persistence\Configurations\Hostel\HostelRoomConfiguration.cs": """using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Hostel;

public class HostelRoomConfiguration : IEntityTypeConfiguration<HostelRoom>
{
    public void Configure(EntityTypeBuilder<HostelRoom> builder)
    {
        builder.ToTable("hostel_rooms");
        builder.HasKey(x => x.Id);
        builder.HasIndex(x => x.RoomNumber);
        builder.HasQueryFilter(x => !x.IsDeleted);
        builder.HasMany(x => x.Allocations).WithOne(x => x.HostelRoom).HasForeignKey(x => x.HostelRoomId);
    }
}""",
    r"CampusLifeOS.Infrastructure\Persistence\Configurations\Hostel\RoomAllocationConfiguration.cs": """using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using CampusLifeOS.Domain.Entities.Hostel;

namespace CampusLifeOS.Infrastructure.Persistence.Configurations.Hostel;

public class RoomAllocationConfiguration : IEntityTypeConfiguration<RoomAllocation>
{
    public void Configure(EntityTypeBuilder<RoomAllocation> builder)
    {
        builder.ToTable("room_allocations");
        builder.HasKey(x => x.Id);
        builder.HasIndex(x => x.AllocationNumber).IsUnique();
        builder.HasIndex(x => x.StudentId);
        builder.HasQueryFilter(x => !x.IsDeleted);
    }
}""",

    # Infrastructure Repositories
    r"CampusLifeOS.Infrastructure\Persistence\Repositories\HostelBlockRepository.cs": """using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class HostelBlockRepository(DbContext context) : IHostelBlockRepository
{
    public async Task<HostelBlock?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) => await context.Set<HostelBlock>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    public async Task<IReadOnlyList<HostelBlock>> GetAllAsync(CancellationToken cancellationToken = default) => await context.Set<HostelBlock>().ToListAsync(cancellationToken);
    public async Task AddAsync(HostelBlock block, CancellationToken cancellationToken = default) => await context.Set<HostelBlock>().AddAsync(block, cancellationToken);
    public Task UpdateAsync(HostelBlock block, CancellationToken cancellationToken = default) { context.Set<HostelBlock>().Update(block); return Task.CompletedTask; }
}""",
    r"CampusLifeOS.Infrastructure\Persistence\Repositories\HostelRoomRepository.cs": """using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class HostelRoomRepository(DbContext context) : IHostelRoomRepository
{
    public async Task<HostelRoom?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) => await context.Set<HostelRoom>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    public async Task<(IReadOnlyList<HostelRoom> Items, int TotalCount)> GetAllAsync(HostelRoomSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = context.Set<HostelRoom>().AsQueryable();
        if(!string.IsNullOrEmpty(searchParams.SearchTerm)) query = query.Where(x => EF.Functions.Like(x.RoomNumber, $"%{searchParams.SearchTerm}%"));
        var count = await query.CountAsync(cancellationToken);
        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        return (items, count);
    }
    public async Task AddAsync(HostelRoom room, CancellationToken cancellationToken = default) => await context.Set<HostelRoom>().AddAsync(room, cancellationToken);
    public Task UpdateAsync(HostelRoom room, CancellationToken cancellationToken = default) { context.Set<HostelRoom>().Update(room); return Task.CompletedTask; }
}""",
    r"CampusLifeOS.Infrastructure\Persistence\Repositories\RoomAllocationRepository.cs": """using Microsoft.EntityFrameworkCore;
using CampusLifeOS.Domain.Entities.Hostel;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.Infrastructure.Persistence.Repositories;

public class RoomAllocationRepository(DbContext context) : IRoomAllocationRepository
{
    public async Task<RoomAllocation?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    public async Task<RoomAllocation?> GetByStudentIdAsync(Guid studentId, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().FirstOrDefaultAsync(x => x.StudentId == studentId && x.Status == CampusLifeOS.Domain.Enumerations.AllocationStatus.Active, cancellationToken);
    public async Task<(IReadOnlyList<RoomAllocation> Items, int TotalCount)> GetAllAsync(RoomAllocationSearchParams searchParams, CancellationToken cancellationToken = default)
    {
        var query = context.Set<RoomAllocation>().AsQueryable();
        var count = await query.CountAsync(cancellationToken);
        var items = await query.Skip((searchParams.PageNumber - 1) * searchParams.PageSize).Take(searchParams.PageSize).ToListAsync(cancellationToken);
        return (items, count);
    }
    public async Task<IReadOnlyList<RoomAllocation>> GetAllForExportAsync(RoomAllocationSearchParams searchParams, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().ToListAsync(cancellationToken);
    public async Task<string> GetNextAllocationNumberAsync(int year, CancellationToken cancellationToken = default)
    {
        var count = await context.Set<RoomAllocation>().CountAsync(cancellationToken);
        return $"HST-{year}-{(count + 1):D5}";
    }
    public async Task AddAsync(RoomAllocation allocation, CancellationToken cancellationToken = default) => await context.Set<RoomAllocation>().AddAsync(allocation, cancellationToken);
    public Task UpdateAsync(RoomAllocation allocation, CancellationToken cancellationToken = default) { context.Set<RoomAllocation>().Update(allocation); return Task.CompletedTask; }
    public async Task<HostelStatsModel> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        var blocks = await context.Set<HostelBlock>().CountAsync(cancellationToken);
        var rooms = await context.Set<HostelRoom>().SumAsync(x => x.Capacity, cancellationToken);
        var occupied = await context.Set<HostelRoom>().SumAsync(x => x.OccupiedCount, cancellationToken);
        return new HostelStatsModel(blocks, rooms, occupied, rooms - occupied, rooms > 0 ? (double)occupied/rooms*100 : 0, 0m, new Dictionary<string, double>());
    }
}""",

    # API Layer
    r"CampusLifeOS.API\Controllers\v1\HostelController.cs": """using Microsoft.AspNetCore.Mvc;
using CampusLifeOS.API.Controllers;
using CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelBlock;
using CampusLifeOS.Application.Features.Hostel.Commands.CreateHostelRoom;
using CampusLifeOS.Application.Features.Hostel.Commands.AllocateRoom;
using CampusLifeOS.Application.Features.Hostel.Commands.DeallocateRoom;
using CampusLifeOS.Application.Features.Hostel.Queries.GetHostelBlocks;
using CampusLifeOS.Application.Features.Hostel.Queries.GetHostelRooms;
using CampusLifeOS.Application.Features.Hostel.Queries.GetRoomAllocations;
using CampusLifeOS.Application.Features.Hostel.Queries.GetStudentHostelAllocation;
using CampusLifeOS.Application.Features.Hostel.Queries.GetHostelStats;
using CampusLifeOS.Application.Features.Hostel.Queries.ExportHostelAllocations;
using CampusLifeOS.Domain.Models;

namespace CampusLifeOS.API.Controllers.v1;

[ApiController]
[Route("api/v1/hostels")]
public class HostelController : BaseApiController
{
    [HttpGet("blocks")]
    public async Task<IActionResult> GetBlocks() => HandleResult(await Sender.Send(new GetHostelBlocksQuery()));

    [HttpPost("blocks")]
    public async Task<IActionResult> CreateBlock([FromBody] CreateHostelBlockCommand command) => HandleResult(await Sender.Send(command));

    [HttpGet("rooms")]
    public async Task<IActionResult> GetRooms([FromQuery] HostelRoomSearchParams p) => HandleResult(await Sender.Send(new GetHostelRoomsQuery(p)));

    [HttpPost("rooms")]
    public async Task<IActionResult> CreateRoom([FromBody] CreateHostelRoomCommand command) => HandleResult(await Sender.Send(command));

    [HttpGet("allocations")]
    public async Task<IActionResult> GetAllocations([FromQuery] RoomAllocationSearchParams p) => HandleResult(await Sender.Send(new GetRoomAllocationsQuery(p)));

    [HttpPost("allocations")]
    public async Task<IActionResult> AllocateRoom([FromBody] AllocateRoomCommand command) => HandleResult(await Sender.Send(command));

    [HttpPatch("allocations/{id:guid}/vacate")]
    public async Task<IActionResult> DeallocateRoom(Guid id) => HandleResult(await Sender.Send(new DeallocateRoomCommand(id)));

    [HttpGet("student/{studentId:guid}/allocation")]
    public async Task<IActionResult> GetStudentAllocation(Guid studentId) => HandleResult(await Sender.Send(new GetStudentHostelAllocationQuery(studentId)));

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats() => HandleResult(await Sender.Send(new GetHostelStatsQuery()));

    [HttpGet("export")]
    public async Task<IActionResult> Export([FromQuery] string format, [FromQuery] RoomAllocationSearchParams p)
    {
        var result = await Sender.Send(new ExportHostelAllocationsQuery(format, p));
        if (result.IsSuccess) return File(result.Value, "application/octet-stream", $"allocations.{format}");
        return BadRequest(result.Error);
    }
}"""
}

for path, content in files.items():
    full_path = os.path.join(base, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

print("Files generated successfully!")
