using CampusLifeOS.Domain.Enumerations;
using CampusLifeOS.Domain.Events.Hostel;

namespace CampusLifeOS.Domain.Entities.Hostel;

public class HostelBlock : AuditableEntity
{
    public string BlockName { get; private set; }
    public string BlockCode { get; private set; }
    public HostelType HostelType { get; private set; }
    public string WardenName { get; private set; }
    public string WardenPhone { get; private set; }
    public string WardenEmail { get; private set; }
    public int TotalFloors { get; private set; }
    public int TotalRooms { get; private set; }
    public int TotalCapacity { get; private set; }
    public int OccupiedBeds { get; private set; }
    public string Address { get; private set; }
    
    private readonly List<HostelRoom> _rooms = [];
    public IReadOnlyCollection<HostelRoom> Rooms => _rooms.AsReadOnly();

    private HostelBlock(string blockName, string blockCode, HostelType hostelType, string wardenName, string wardenPhone, string wardenEmail, int totalFloors, int totalRooms, int totalCapacity, string address)
    {
        BlockName = blockName;
        BlockCode = blockCode;
        HostelType = hostelType;
        WardenName = wardenName;
        WardenPhone = wardenPhone;
        WardenEmail = wardenEmail;
        TotalFloors = totalFloors;
        TotalRooms = totalRooms;
        TotalCapacity = totalCapacity;
        Address = address;
        OccupiedBeds = 0;
    }

    public static HostelBlock Create(string blockName, string blockCode, HostelType hostelType, string wardenName, string wardenPhone, string wardenEmail, int totalFloors, int totalRooms, int totalCapacity, string address)
    {
        var block = new HostelBlock(blockName, blockCode, hostelType, wardenName, wardenPhone, wardenEmail, totalFloors, totalRooms, totalCapacity, address);
        block.DomainEvents.Add(new HostelBlockCreatedDomainEvent(block.Id, block.BlockName));
        return block;
    }

    public void Update(string blockName, HostelType hostelType, string wardenName, string wardenPhone, string wardenEmail, int totalFloors, int totalRooms, int totalCapacity, string address)
    {
        BlockName = blockName;
        HostelType = hostelType;
        WardenName = wardenName;
        WardenPhone = wardenPhone;
        WardenEmail = wardenEmail;
        TotalFloors = totalFloors;
        TotalRooms = totalRooms;
        TotalCapacity = totalCapacity;
        Address = address;
    }

    public void IncrementOccupiedBeds()
    {
        OccupiedBeds++;
    }

    public void DecrementOccupiedBeds()
    {
        if (OccupiedBeds > 0) OccupiedBeds--;
    }
}
