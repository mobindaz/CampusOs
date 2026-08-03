using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.DeleteFeeStructure;

public record DeleteFeeStructureCommand(Guid Id) : IRequest<Result>;
