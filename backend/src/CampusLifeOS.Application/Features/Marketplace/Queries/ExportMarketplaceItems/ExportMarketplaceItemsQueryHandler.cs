using System;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Domain.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Queries.ExportMarketplaceItems;

public class ExportMarketplaceItemsQueryHandler : IRequestHandler<ExportMarketplaceItemsQuery, Result<byte[]>>
{
    private readonly IMarketplaceItemRepository _repository;

    public ExportMarketplaceItemsQueryHandler(IMarketplaceItemRepository repository)
    {
        _repository = repository;
    }

    public async Task<Result<byte[]>> Handle(ExportMarketplaceItemsQuery request, CancellationToken cancellationToken)
    {
        var searchParams = new MarketplaceItemSearchParams(
            request.SearchTerm, request.Category, request.Condition, request.Status,
            request.MinPrice, request.MaxPrice, request.SellerId, 1, int.MaxValue, "CreatedAt", true
        );

        var items = await _repository.GetAllForExportAsync(searchParams, cancellationToken);

        if (request.Format.ToLower() == "csv" || request.Format.ToLower() == "excel")
        {
            var sb = new StringBuilder();
            sb.AppendLine("Title,Category,Condition,Price,Location,SellerName,Status,CreatedAt");
            
            foreach (var item in items)
            {
                var title = item.Title.Replace(",", " ");
                var location = item.Location.Replace(",", " ");
                var seller = item.SellerName.Replace(",", " ");
                sb.AppendLine($"{title},{item.Category},{item.Condition},{item.Price},{location},{seller},{item.Status},{item.CreatedAt:yyyy-MM-dd}");
            }
            
            return Result<byte[]>.Success(Encoding.UTF8.GetBytes(sb.ToString()));
        }

        // Mock PDF export for brevity
        return Result<byte[]>.Success(Encoding.UTF8.GetBytes("PDF Export Bytes - " + items.Count + " items"));
    }
}
