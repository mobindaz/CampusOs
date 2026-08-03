using System;
using CampusLifeOS.Domain.Common;
using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Transport;

namespace CampusLifeOS.Domain.Entities.Transport;

public class BusPass : AuditableEntity
{
    public string PassNumber { get; private set; } = string.Empty;
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; } = string.Empty;
    public string StudentName { get; private set; } = string.Empty;
    public string StudentEmail { get; private set; } = string.Empty;
    public string StudentDepartment { get; private set; } = string.Empty;
    public Guid BusRouteId { get; private set; }
    public BusRoute BusRoute { get; private set; } = null!;
    public string RouteName { get; private set; } = string.Empty;
    public string StopName { get; private set; } = string.Empty;
    public DateOnly ValidFrom { get; private set; }
    public DateOnly ValidTo { get; private set; }
    public decimal AmountPaid { get; private set; }
    public string FeeStatus { get; private set; } = string.Empty;
    public PassStatus Status { get; private set; }
    public int? SeatNumber { get; private set; }

    private BusPass() { }

    public static BusPass Create(
        string passNumber,
        Guid studentId,
        string studentEnrollmentNumber,
        string studentName,
        string studentEmail,
        string studentDepartment,
        Guid busRouteId,
        string routeName,
        string stopName,
        DateOnly validFrom,
        DateOnly validTo,
        decimal amountPaid,
        string feeStatus = "Paid",
        int? seatNumber = null)
    {
        var pass = new BusPass
        {
            Id = Guid.NewGuid(),
            PassNumber = passNumber,
            StudentId = studentId,
            StudentEnrollmentNumber = studentEnrollmentNumber,
            StudentName = studentName,
            StudentEmail = studentEmail,
            StudentDepartment = studentDepartment,
            BusRouteId = busRouteId,
            RouteName = routeName,
            StopName = stopName,
            ValidFrom = validFrom,
            ValidTo = validTo,
            AmountPaid = amountPaid,
            FeeStatus = feeStatus,
            SeatNumber = seatNumber,
            Status = PassStatus.Active
        };

        pass.AddDomainEvent(new BusPassIssuedDomainEvent(pass.Id, pass.PassNumber, pass.StudentName, pass.RouteName));
        return pass;
    }

    public void UpdateStatus(PassStatus status)
    {
        Status = status;
    }

    public bool IsActive(DateOnly today) => Status == PassStatus.Active && today >= ValidFrom && today <= ValidTo;
}
