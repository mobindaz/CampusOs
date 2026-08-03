using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.RecordFeePayment;

public record RecordFeePaymentCommand(RecordPaymentDto Data) : IRequest<Result<FeePaymentDto>>;
