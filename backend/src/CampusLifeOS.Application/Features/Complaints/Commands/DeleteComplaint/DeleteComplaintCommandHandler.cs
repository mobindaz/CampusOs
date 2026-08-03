using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.DeleteComplaint;

public class DeleteComplaintCommandHandler : IRequestHandler<DeleteComplaintCommand, Result>
{
    private readonly IComplaintRepository _complaintRepository;
    private readonly IUnitOfWork _unitOfWork;

    public DeleteComplaintCommandHandler(IComplaintRepository complaintRepository, IUnitOfWork unitOfWork)
    {
        _complaintRepository = complaintRepository;
        _unitOfWork = unitOfWork;
    }

    public async Task<Result> Handle(DeleteComplaintCommand request, CancellationToken cancellationToken)
    {
        var deleted = await _complaintRepository.SoftDeleteAsync(request.Id, cancellationToken);
        if (!deleted)
        {
            return Result.Failure("Complaint not found.");
        }

        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return Result.Success();
    }
}
