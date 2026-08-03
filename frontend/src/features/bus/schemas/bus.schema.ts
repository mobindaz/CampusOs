import { z } from 'zod';
import { VehicleStatus } from '../../../../types/bus.types';

export const createBusRouteSchema = z.object({
  routeNumber: z.string().min(1, 'Route number is required'),
  routeName: z.string().min(2, 'Route name is required'),
  startPoint: z.string().min(2, 'Start point is required'),
  endPoint: z.string().min(2, 'End point is required'),
  stops: z.array(z.string()).min(2, 'At least 2 stops required'),
  morningTime: z.string().min(1, 'Morning time is required'),
  eveningTime: z.string().min(1, 'Evening time is required'),
  totalSeats: z.number().min(1, 'Total seats must be at least 1'),
  monthlyFee: z.number().min(0, 'Monthly fee cannot be negative'),
  driverName: z.string().min(2, 'Driver name is required'),
  driverPhone: z.string().regex(/^\+?[\d\s-]{10,}$/, 'Invalid phone number'),
  vehicleNumber: z.string().min(4, 'Vehicle number is required'),
  status: z.nativeEnum(VehicleStatus)
});

export type CreateBusRouteFormValues = z.infer<typeof createBusRouteSchema>;

export const issueBusPassSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required'),
  routeId: z.string().min(1, 'Route ID is required'),
  pickupStop: z.string().min(1, 'Pickup stop is required'),
  validFrom: z.string().min(1, 'Valid from date is required'),
  validTo: z.string().min(1, 'Valid to date is required'),
  fareAmount: z.number().min(0, 'Fare amount cannot be negative')
});

export type IssueBusPassFormValues = z.infer<typeof issueBusPassSchema>;
