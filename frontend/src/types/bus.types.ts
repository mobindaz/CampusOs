export enum VehicleStatus {
  Active = 1,
  Maintenance = 2,
  OutOfService = 3,
  Retired = 4
}

export enum PassStatus {
  Active = 1,
  Expired = 2,
  Suspended = 3,
  Cancelled = 4
}

export interface BusRoute {
  id: string;
  routeNumber: string;
  routeName: string;
  startPoint: string;
  endPoint: string;
  stops: string[];
  morningTime: string;
  eveningTime: string;
  totalSeats: number;
  availableSeats: number;
  monthlyFee: number;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
  status: VehicleStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BusPass {
  id: string;
  passNumber: string;
  studentId: string;
  studentName: string;
  enrollmentNumber: string;
  routeId: string;
  routeName: string;
  pickupStop: string;
  validFrom: string;
  validTo: string;
  fareAmount: number;
  status: PassStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBusRouteRequest {
  routeNumber: string;
  routeName: string;
  startPoint: string;
  endPoint: string;
  stops: string[];
  morningTime: string;
  eveningTime: string;
  totalSeats: number;
  monthlyFee: number;
  driverName: string;
  driverPhone: string;
  vehicleNumber: string;
  status: VehicleStatus;
}

export interface UpdateBusRouteRequest extends Partial<CreateBusRouteRequest> {}

export interface IssueBusPassRequest {
  studentId: string;
  routeId: string;
  pickupStop: string;
  validFrom: string;
  validTo: string;
  fareAmount: number;
}

export interface TransportStats {
  totalRoutes: number;
  activeBuses: number;
  totalPassHolders: number;
  monthlyRevenue: number;
}

export interface BusRoutesQueryParams {
  searchTerm?: string;
  status?: VehicleStatus;
  minFee?: number;
  maxFee?: number;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface BusPassesQueryParams {
  searchTerm?: string;
  status?: PassStatus;
  routeId?: string;
  pageNumber?: number;
  pageSize?: number;
  sortBy?: string;
  sortDescending?: boolean;
}

export interface PaginatedList<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export const VEHICLE_STATUS_LABELS: Record<number, string> = {
  [VehicleStatus.Active]: 'Active',
  [VehicleStatus.Maintenance]: 'Maintenance',
  [VehicleStatus.OutOfService]: 'Out of Service',
  [VehicleStatus.Retired]: 'Retired'
};

export const PASS_STATUS_LABELS: Record<number, string> = {
  [PassStatus.Active]: 'Active',
  [PassStatus.Expired]: 'Expired',
  [PassStatus.Suspended]: 'Suspended',
  [PassStatus.Cancelled]: 'Cancelled'
};

export function getVehicleStatusColor(status: VehicleStatus): string {
  switch (status) {
    case VehicleStatus.Active: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case VehicleStatus.Maintenance: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case VehicleStatus.OutOfService: return 'bg-red-500/10 text-red-400 border-red-500/20';
    case VehicleStatus.Retired: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}

export function getPassStatusColor(status: PassStatus): string {
  switch (status) {
    case PassStatus.Active: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case PassStatus.Expired: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case PassStatus.Suspended: return 'bg-red-500/10 text-red-400 border-red-500/20';
    case PassStatus.Cancelled: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
}
