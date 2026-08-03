using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Placement.Commands.CreateCompany;

public record CreateCompanyCommand(CreateCompanyDto Data) : IRequest<Result<CompanyDto>>;
