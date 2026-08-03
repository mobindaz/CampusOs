using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Interfaces;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Entities.Fees;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.GenerateFeeInvoice;

public class GenerateFeeInvoiceCommandHandler(IFeeInvoiceRepository repository, IUnitOfWork unitOfWork) : IRequestHandler<GenerateFeeInvoiceCommand, Result<FeeInvoiceDto>>
{
    public async Task<Result<FeeInvoiceDto>> Handle(GenerateFeeInvoiceCommand request, CancellationToken cancellationToken)
    {
        var data = request.Data;
        var invoiceNumber = await repository.GetNextInvoiceNumberAsync(DateTime.UtcNow.Year, cancellationToken);

        var entity = FeeInvoice.Create(invoiceNumber, data.StudentId, data.StudentEnrollmentNumber, data.StudentName, data.FeeStructureId, data.FeeType, data.AcademicYear, data.Semester, data.TotalAmount, data.DiscountAmount, data.DueDate);
        
        await repository.AddAsync(entity, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);

        var dto = new FeeInvoiceDto(entity.Id, entity.InvoiceNumber, entity.StudentId, entity.StudentEnrollmentNumber, entity.StudentName, entity.FeeStructureId, entity.FeeType, entity.FeeType.ToString(), entity.AcademicYear, entity.Semester, entity.TotalAmount, entity.DiscountAmount, entity.NetAmount, entity.PaidAmount, entity.DueAmount, entity.DueDate, entity.Status, entity.Status.ToString(), entity.CreatedAt, Array.Empty<FeePaymentDto>());
        
        return Result<FeeInvoiceDto>.Success(dto);
    }
}
