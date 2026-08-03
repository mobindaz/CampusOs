export enum HostelType {
  BoysHostel = 1,
  GirlsHostel = 2,
  CoEdHostel = 3,
  InternationalHostel = 4
}

export enum RoomType {
  Single = 1,
  DoubleSharing = 2,
  TripleSharing = 3,
  Dormitory = 4
}

export enum RoomStatus {
  Available = 1,
  FullyOccupied = 2,
  UnderMaintenance = 3,
  Reserved = 4
}

export enum AllocationStatus {
  Active = 1,
  Vacated = 2,
  Transferred = 3,
  Suspended = 4
}

export interface HostelBlock {
  id: string;
  name: string;
  code: string;
  type: HostelType;
  wardenName: string;
  wardenPhone: string;
  wardenEmail: string;
  totalFloors: number;
  totalCapacity: number;
  createdAt: string;
  updatedAt: string;
}

export interface HostelRoom {
  id: string;
  blockId: string;
  blockName: string;
  roomNumber: string;
  floor: number;
  type: RoomType;
  capacity: number;
  occupiedBeds: number;
  monthlyRent: number;
  hasAC: boolean;
  hasAttachedBath: boolean;
  status: RoomStatus;
  createdAt: string;
  updatedAt: string;
}

export interface RoomAllocation {
  id: string;
  studentId: string;
  studentName: string;
  enrollmentNo: string;
  roomId: string;
  roomNumber: string;
  blockName: string;
  bedNumber: number;
  allocatedDate: string;
  validUntil: string;
  rentAmount: number;
  feePaid: boolean;
  status: AllocationStatus;
  createdAt: string;
}

export interface CreateHostelBlockRequest {
  name: string;
  code: string;
  type: HostelType;
  wardenName: string;
  wardenPhone: string;
  wardenEmail: string;
  totalFloors: number;
  totalCapacity: number;
}

export interface CreateHostelRoomRequest {
  blockId: string;
  roomNumber: string;
  floor: number;
  type: RoomType;
  capacity: number;
  monthlyRent: number;
  hasAC: boolean;
  hasAttachedBath: boolean;
}

export interface AllocateRoomRequest {
  studentId: string;
  roomId: string;
  bedNumber: number;
  allocatedDate: string;
  validUntil: string;
  rentAmount: number;
  feePaid: boolean;
}

export interface HostelStats {
  totalBlocks: number;
  totalBeds: number;
  occupiedBeds: number;
  occupancyRate: number;
}

export interface HostelRoomsQueryParams {
  searchTerm?: string;
  hostelBlockId?: string;
  roomType?: RoomType;
  status?: RoomStatus;
  hasAC?: boolean;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface AllocationsQueryParams {
  searchTerm?: string;
  blockId?: string;
  status?: AllocationStatus;
  pageNumber?: number;
  pageSize?: number;
}

export const HOSTEL_TYPE_LABELS: Record<number, string> = {
  [HostelType.BoysHostel]: 'Boys Hostel',
  [HostelType.GirlsHostel]: 'Girls Hostel',
  [HostelType.CoEdHostel]: 'Co-Ed Hostel',
  [HostelType.InternationalHostel]: 'International Hostel',
};

export const ROOM_TYPE_LABELS: Record<number, string> = {
  [RoomType.Single]: 'Single',
  [RoomType.DoubleSharing]: 'Double Sharing',
  [RoomType.TripleSharing]: 'Triple Sharing',
  [RoomType.Dormitory]: 'Dormitory',
};

export const ROOM_STATUS_LABELS: Record<number, string> = {
  [RoomStatus.Available]: 'Available',
  [RoomStatus.FullyOccupied]: 'Fully Occupied',
  [RoomStatus.UnderMaintenance]: 'Under Maintenance',
  [RoomStatus.Reserved]: 'Reserved',
};

export const ALLOCATION_STATUS_LABELS: Record<number, string> = {
  [AllocationStatus.Active]: 'Active',
  [AllocationStatus.Vacated]: 'Vacated',
  [AllocationStatus.Transferred]: 'Transferred',
  [AllocationStatus.Suspended]: 'Suspended',
};

export function getRoomStatusColor(status: RoomStatus): string {
  switch (status) {
    case RoomStatus.Available:
      return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case RoomStatus.FullyOccupied:
      return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case RoomStatus.UnderMaintenance:
      return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case RoomStatus.Reserved:
      return 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20';
    default:
      return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}

export function getAllocationStatusColor(status: AllocationStatus): string {
  switch (status) {
    case AllocationStatus.Active:
      return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case AllocationStatus.Vacated:
      return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    case AllocationStatus.Transferred:
      return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case AllocationStatus.Suspended:
      return 'bg-red-500/10 text-red-500 border-red-500/20';
    default:
      return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
  }
}
