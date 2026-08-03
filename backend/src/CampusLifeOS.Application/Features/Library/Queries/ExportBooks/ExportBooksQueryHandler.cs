using System.Threading;
using System.Threading.Tasks;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Interfaces;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Queries.ExportBooks;

public class ExportBooksQueryHandler : IRequestHandler<ExportBooksQuery, Result<byte[]>>
{
    private readonly IBookRepository _bookRepository;

    public ExportBooksQueryHandler(IBookRepository bookRepository)
    {
        _bookRepository = bookRepository;
    }

    public async Task<Result<byte[]>> Handle(ExportBooksQuery request, CancellationToken cancellationToken)
    {
        var books = await _bookRepository.GetAllForExportAsync(request.SearchParams, cancellationToken);
        // In a real app, generate excel or pdf using EPPlus or similar here based on books data and request.Format.
        // Returning dummy bytes for now.
        return Result<byte[]>.Success(new byte[] { 0x00 }); 
    }
}
