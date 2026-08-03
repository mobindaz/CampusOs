using System;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.UpdateFeeStructure;

public record UpdateFeeStructureCommand(Guid Id, UpdateFeeStructureDto Data) : IRequest<Result<FeeStructureDto>>;
