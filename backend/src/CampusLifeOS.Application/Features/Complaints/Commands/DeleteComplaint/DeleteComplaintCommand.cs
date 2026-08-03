using System;
using CampusLifeOS.Application.Common.Models;
using MediatR;

namespace CampusLifeOS.Application.Features.Complaints.Commands.DeleteComplaint;

public record DeleteComplaintCommand(Guid Id) : IRequest<Result>;
