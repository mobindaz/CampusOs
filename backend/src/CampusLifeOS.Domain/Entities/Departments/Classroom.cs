using System;
using CampusLifeOS.Domain.Common;

namespace CampusLifeOS.Domain.Entities.Departments
{
    public class Classroom : AuditableEntity
    {
        public Guid BuildingId { get; private set; }
        public virtual Building? Building { get; private set; }
        public string RoomNumber { get; private set; } = string.Empty;
        public int Capacity { get; private set; } = 60;
        public string RoomType { get; private set; } = "LectureHall"; // LectureHall, Lab, SeminarHall, Auditorium
        public string? AmenitiesJson { get; private set; } // Projector, SmartBoard, AC
        public bool IsActive { get; private set; } = true;

        private Classroom() { }

        public static Classroom Create(Guid buildingId, string roomNumber, int capacity = 60, string roomType = "LectureHall", string? amenitiesJson = null)
        {
            return new Classroom
            {
                Id = Guid.NewGuid(),
                BuildingId = buildingId,
                RoomNumber = roomNumber,
                Capacity = capacity,
                RoomType = roomType,
                AmenitiesJson = amenitiesJson,
                IsActive = true
            };
        }

        public void Update(string roomNumber, int capacity, string roomType, string? amenitiesJson, bool isActive)
        {
            RoomNumber = roomNumber;
            Capacity = capacity;
            RoomType = roomType;
            AmenitiesJson = amenitiesJson;
            IsActive = isActive;
        }
    }
}
