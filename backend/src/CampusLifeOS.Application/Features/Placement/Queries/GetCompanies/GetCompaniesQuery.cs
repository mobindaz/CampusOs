using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;
using System.Collections.Generic;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetCompanies;

public record GetCompaniesQuery() : IRequest<Result<IReadOnlyList<CompanyDto>>>;
