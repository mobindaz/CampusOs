using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.SignCertificate;

public record SignCertificateCommand(Guid CertificateId, string SignatureData) : IRequest<Result<TcCertificateDto>>;
