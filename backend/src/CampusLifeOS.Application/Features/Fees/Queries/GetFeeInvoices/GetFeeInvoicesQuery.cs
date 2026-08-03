using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeInvoices;

public record GetFeeInvoicesQuery(FeeInvoiceSearchParams Params) : IRequest<Result<PaginatedList<FeeInvoiceDto>>>;
