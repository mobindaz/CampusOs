using System.Collections.Generic;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Fees.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Fees.Queries.GetFeeStructures;

public record GetFeeStructuresQuery : IRequest<Result<IReadOnlyList<FeeStructureDto>>>;
