using System;
using System.Threading;
using System.Threading.Tasks;
using MediatR;
using AutoMapper;
using CampusLifeOS.Application.Common.Models;
using CampusLifeOS.Domain.Entities.Events;
using CampusLifeOS.Domain.Events.Events;
using CampusLifeOS.Domain.Interfaces;
using CampusLifeOS.Application.Features.Events.DTOs;

namespace CampusLifeOS.Application.Features.Events.Commands.RegisterForEvent;

public class RegisterForEventCommandHandler(ICampusEventRepository eventRepository, IEventRegistrationRepository registrationRepository, IMapper mapper) : IRequestHandler<RegisterForEventCommand, Result<EventRegistrationDto>>
{
    public async Task<Result<EventRegistrationDto>> Handle(RegisterForEventCommand request, CancellationToken cancellationToken)
    {
        var e = await eventRepository.GetByIdAsync(request.Data.EventId, cancellationToken);
        if (e == null) return Result<EventRegistrationDto>.Failure("Event not found.");
        
        if (!e.IsRegistrationOpen) return Result<EventRegistrationDto>.Failure("Registration is closed or event is at capacity.");

        var exists = await registrationRepository.ExistsByStudentAndEventAsync(request.Data.StudentId, request.Data.EventId, cancellationToken);
        if (exists) return Result<EventRegistrationDto>.Failure("Student is already registered for this event.");

        var reg = EventRegistration.Create(
            request.Data.EventId,
            request.Data.StudentId,
            request.Data.StudentName,
            request.Data.StudentEnrollmentNumber,
            request.Data.StudentEmail,
            request.Data.StudentDepartment
        );
        reg.DomainEvents.Add(new EventRegistrationDomainEvent(reg.EventId, reg.StudentId, reg.StudentName));

        e.IncrementRegistrations();

        await registrationRepository.AddAsync(reg, cancellationToken);
        await eventRepository.UpdateAsync(e, cancellationToken);

        return Result<EventRegistrationDto>.Success(mapper.Map<EventRegistrationDto>(reg));
    }
}
