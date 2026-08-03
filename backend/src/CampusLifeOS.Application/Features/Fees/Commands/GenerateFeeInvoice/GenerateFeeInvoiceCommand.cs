using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.GenerateFeeInvoice;

public record GenerateFeeInvoiceCommand(GenerateInvoiceDto Data) : IRequest<Result<FeeInvoiceDto>>;
