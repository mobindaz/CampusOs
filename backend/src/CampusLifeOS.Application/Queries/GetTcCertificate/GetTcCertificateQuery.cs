using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Queries.GetTcCertificate;

public record GetTcCertificateQuery(Guid ApplicationId) : IRequest<Result<TcCertificateDto>>;
