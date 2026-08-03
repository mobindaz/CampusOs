using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Queries.VerifyTC;

public record VerifyTCQuery(string CertificateNumber) : IRequest<Result<TCVerificationDto>>;
