using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Queries.DownloadTcPdf;

public record DownloadTcPdfQuery(Guid CertificateId) : IRequest<Result<byte[]>>;
