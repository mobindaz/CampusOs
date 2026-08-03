using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Queries.GetCompanies;

public class GetCompaniesQueryHandler(ICompanyRepository companyRepository) : IRequestHandler<GetCompaniesQuery, Result<IReadOnlyList<CompanyDto>>>
{
    public async Task<Result<IReadOnlyList<CompanyDto>>> Handle(GetCompaniesQuery request, CancellationToken cancellationToken)
    {
        var companies = await companyRepository.GetAllAsync(cancellationToken);
        var dtos = companies.Select(c => new CompanyDto(c.Id, c.Name, c.Website, c.Industry, c.CompanyTier, c.CompanyTier.ToString(), c.ContactPersonName, c.ContactEmail, c.ContactPhone, c.Address, c.LogoUrl)).ToList();
        return Result<IReadOnlyList<CompanyDto>>.Success(dtos);
    }
}
