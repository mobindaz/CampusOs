using MediatR;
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
}
