using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.TC.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.TC.Commands.IssueCertificate;

public record IssueCertificateCommand(Guid ApplicationId, string? CharacterAndConduct) : IRequest<Result<TCApplicationDto>>;
