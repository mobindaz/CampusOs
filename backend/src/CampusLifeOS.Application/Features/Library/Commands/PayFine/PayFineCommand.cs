using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Library.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Library.Commands.PayFine;

public record PayFineCommand(Guid BookIssueId) : IRequest<Result<BookIssueDto>>;
