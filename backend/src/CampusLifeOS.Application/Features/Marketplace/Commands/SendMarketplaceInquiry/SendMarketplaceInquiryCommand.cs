using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Application.Features.Marketplace.DTOs;
using MediatR;

namespace CampusLifeOS.Application.Features.Marketplace.Commands.SendMarketplaceInquiry;

public record SendMarketplaceInquiryCommand(SendInquiryDto Data) : IRequest<Result<MarketplaceInquiryDto>>;
