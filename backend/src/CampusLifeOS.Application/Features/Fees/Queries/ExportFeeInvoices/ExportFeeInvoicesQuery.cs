using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.ExportFeeInvoices;

public record ExportFeeInvoicesQuery(string Format, FeeInvoiceSearchParams Params) : IRequest<Result<byte[]>>;
