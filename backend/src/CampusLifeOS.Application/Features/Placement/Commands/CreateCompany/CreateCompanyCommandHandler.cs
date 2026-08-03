using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Placement.DTOs;
using CampusLifeOS.Domain.Entities.Placement;
using CampusLifeOS.Domain.Interfaces;
using MediatR;
using System.Threading;
using System.Threading.Tasks;

namespace CampusLifeOS.Application.Features.Placement.Commands.CreateCompany;

public class CreateCompanyCommandHandler(ICompanyRepository companyRepository, IUnitOfWork unitOfWork) : IRequestHandler<CreateCompanyCommand, Result<CompanyDto>>
{
    public async Task<Result<CompanyDto>> Handle(CreateCompanyCommand request, CancellationToken cancellationToken)
    {
        var company = Company.Create(request.Data.Name, request.Data.Website, request.Data.Industry, request.Data.CompanyTier, request.Data.ContactPersonName, request.Data.ContactEmail, request.Data.ContactPhone, request.Data.Address, request.Data.LogoUrl);
        await companyRepository.AddAsync(company, cancellationToken);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        var dto = new CompanyDto(company.Id, company.Name, company.Website, company.Industry, company.CompanyTier, company.CompanyTier.ToString(), company.ContactPersonName, company.ContactEmail, company.ContactPhone, company.Address, company.LogoUrl);
        return Result<CompanyDto>.Success(dto);
    }
}
