using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeInvoiceById;

public record GetFeeInvoiceByIdQuery(Guid Id) : IRequest<Result<FeeInvoiceDto>>;
