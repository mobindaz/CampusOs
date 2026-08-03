using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Hostel;

namespace CampusLifeOS.Domain.Entities.Hostel;

public class RoomAllocation : AuditableEntity
{
    public string AllocationNumber { get; private set; }
    public Guid StudentId { get; private set; }
    public string StudentEnrollmentNumber { get; private set; }
    public string StudentName { get; private set; }
    public string StudentEmail { get; private set; }
    public string StudentDepartment { get; private set; }
    public Guid HostelBlockId { get; private set; }
    public string BlockName { get; private set; }
    public Guid HostelRoomId { get; private set; }
    public HostelRoom HostelRoom { get; private set; } = null!;
    public string RoomNumber { get; private set; }
    public int BedNumber { get; private set; }
    public DateOnly AllocatedFrom { get; private set; }
    public DateOnly AllocatedTo { get; private set; }
    public decimal MonthlyRent { get; private set; }
    public bool FeePaid { get; private set; }
    public AllocationStatus Status { get; private set; }

    private RoomAllocation(string allocationNumber, Guid studentId, string studentEnrollmentNumber, string studentName, string studentEmail, string studentDepartment, Guid hostelBlockId, string blockName, Guid hostelRoomId, string roomNumber, int bedNumber, DateOnly allocatedFrom, DateOnly allocatedTo, decimal monthlyRent, bool feePaid)
    {
        AllocationNumber = allocationNumber;
        StudentId = studentId;
        StudentEnrollmentNumber = studentEnrollmentNumber;
        StudentName = studentName;
        StudentEmail = studentEmail;
        StudentDepartment = studentDepartment;
        HostelBlockId = hostelBlockId;
        BlockName = blockName;
        HostelRoomId = hostelRoomId;
        RoomNumber = roomNumber;
        BedNumber = bedNumber;
        AllocatedFrom = allocatedFrom;
        AllocatedTo = allocatedTo;
        MonthlyRent = monthlyRent;
        FeePaid = feePaid;
        Status = AllocationStatus.Active;
    }

    public static RoomAllocation Create(string allocationNumber, Guid studentId, string studentEnrollmentNumber, string studentName, string studentEmail, string studentDepartment, Guid hostelBlockId, string blockName, Guid hostelRoomId, string roomNumber, int bedNumber, DateOnly allocatedFrom, DateOnly allocatedTo, decimal monthlyRent, bool feePaid = true)
    {
        var allocation = new RoomAllocation(allocationNumber, studentId, studentEnrollmentNumber, studentName, studentEmail, studentDepartment, hostelBlockId, blockName, hostelRoomId, roomNumber, bedNumber, allocatedFrom, allocatedTo, monthlyRent, feePaid);
        allocation.DomainEvents.Add(new RoomAllocatedDomainEvent(allocation.Id, studentId, studentName, roomNumber));
        return allocation;
    }

    public void Vacate()
    {
        Status = AllocationStatus.Vacated;
    }
}
