using CampusLifeOS.Domain.Enumerations;

namespace CampusLifeOS.Domain.Entities.Hostel;

public class HostelRoom : AuditableEntity
{
    public Guid HostelBlockId { get; private set; }
    public HostelBlock HostelBlock { get; private set; } = null!;
    public string BlockName { get; private set; }
    public string RoomNumber { get; private set; }
    public int Floor { get; private set; }
    public RoomType RoomType { get; private set; }
    public int Capacity { get; private set; }
    public int OccupiedCount { get; private set; }
    public decimal MonthlyRent { get; private set; }
    public RoomStatus Status { get; private set; }
    public bool HasAC { get; private set; }
    public bool HasAttachedBathroom { get; private set; }
    
    private readonly List<RoomAllocation> _allocations = [];
    public IReadOnlyCollection<RoomAllocation> Allocations => _allocations.AsReadOnly();

    private HostelRoom(Guid hostelBlockId, string blockName, string roomNumber, int floor, RoomType roomType, int capacity, decimal monthlyRent, bool hasAC, bool hasAttachedBathroom)
    {
        HostelBlockId = hostelBlockId;
        BlockName = blockName;
        RoomNumber = roomNumber;
        Floor = floor;
        RoomType = roomType;
        Capacity = capacity;
        MonthlyRent = monthlyRent;
        HasAC = hasAC;
        HasAttachedBathroom = hasAttachedBathroom;
        Status = RoomStatus.Available;
        OccupiedCount = 0;
    }

    public static HostelRoom Create(Guid hostelBlockId, string blockName, string roomNumber, int floor, RoomType roomType, int capacity, decimal monthlyRent, bool hasAC = false, bool hasAttachedBathroom = false)
    {
        return new HostelRoom(hostelBlockId, blockName, roomNumber, floor, roomType, capacity, monthlyRent, hasAC, hasAttachedBathroom);
    }

    public void Update(string roomNumber, int floor, RoomType roomType, int capacity, decimal monthlyRent, bool hasAC, bool hasAttachedBathroom, RoomStatus status)
    {
        RoomNumber = roomNumber;
        Floor = floor;
        RoomType = roomType;
        Capacity = capacity;
        MonthlyRent = monthlyRent;
        HasAC = hasAC;
        HasAttachedBathroom = hasAttachedBathroom;
        Status = status;
    }

    public void IncrementOccupied()
    {
        OccupiedCount++;
        if (OccupiedCount >= Capacity)
        {
            Status = RoomStatus.FullyOccupied;
        }
    }

    public void DecrementOccupied()
    {
        if (OccupiedCount > 0) OccupiedCount--;
        if (OccupiedCount < Capacity)
        {
            Status = RoomStatus.Available;
        }
    }
}
