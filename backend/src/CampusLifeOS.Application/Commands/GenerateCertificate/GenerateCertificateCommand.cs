using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Commands.GenerateCertificate;

public record GenerateCertificateCommand(Guid ApplicationId, GenerateCertificateDto Data) : IRequest<Result<TcCertificateDto>>;
