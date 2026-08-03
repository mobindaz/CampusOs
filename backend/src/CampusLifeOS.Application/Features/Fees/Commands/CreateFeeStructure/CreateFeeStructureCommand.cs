using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Commands.CreateFeeStructure;

public record CreateFeeStructureCommand(CreateFeeStructureDto Data) : IRequest<Result<FeeStructureDto>>;
