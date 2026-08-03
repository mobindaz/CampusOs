using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Commands.EmailCertificate;

public record EmailCertificateCommand(Guid CertificateId) : IRequest<Result>;
