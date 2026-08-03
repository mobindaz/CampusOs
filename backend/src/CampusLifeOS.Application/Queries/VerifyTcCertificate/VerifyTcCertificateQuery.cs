using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Queries.VerifyTcCertificate;

public record VerifyTcCertificateQuery(string CertificateNumber) : IRequest<Result<VerifyTcDto>>;
