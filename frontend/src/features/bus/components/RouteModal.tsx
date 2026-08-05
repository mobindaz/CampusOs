import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X, Plus, Trash2 } from 'lucide-react';
import { BusRoute, VehicleStatus, VEHICLE_STATUS_LABELS } from '../../../types/bus.types';
import { createBusRouteSchema, CreateBusRouteFormValues } from '../schemas/bus.schema';
import { Modal } from '../../../components/shared/Modal';
import { useCreateBusRoute } from '../hooks/useCreateBusRoute';
import { useUpdateBusRoute } from '../hooks/useUpdateBusRoute';
import { useForm as useRHForm } from 'react-hook-form';

interface RouteModalProps {
  isOpen: boolean;
  onClose: () => void;
  route: BusRoute | null;
}

export const RouteModal: React.FC<RouteModalProps> = ({ isOpen, onClose, route }) => {
  const createMutation = useCreateBusRoute();
  const updateMutation = useUpdateBusRoute();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useRHForm<CreateBusRouteFormValues>({
    resolver: zodResolver(createBusRouteSchema),
    defaultValues: {
      routeNumber: '',
      routeName: '',
      startPoint: '',
      endPoint: '',
      stops: [''],
      morningTime: '',
      eveningTime: '',
      totalSeats: 40,
      monthlyFee: 0,
      driverName: '',
      driverPhone: '',
      vehicleNumber: '',
      status: VehicleStatus.Active
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: control as any,
    name: "stops" as any
  });

  useEffect(() => {
    if (route) {
      reset({
        ...route,
        status: route.status
      });
    } else {
      reset({
        routeNumber: '',
        routeName: '',
        startPoint: '',
        endPoint: '',
        stops: [''],
        morningTime: '',
        eveningTime: '',
        totalSeats: 40,
        monthlyFee: 0,
        driverName: '',
        driverPhone: '',
        vehicleNumber: '',
        status: VehicleStatus.Active
      });
    }
  }, [route, reset, isOpen]);

  const onSubmit = (data: CreateBusRouteFormValues) => {
    if (route) {
      updateMutation.mutate({ id: route.id, data: data as any }, {
        onSuccess: () => {
          onClose();
        }
      });
    } else {
      createMutation.mutate(data as any, {
        onSuccess: () => {
          onClose();
        }
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={route ? "Edit Bus Route" : "Create Bus Route"}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Route Number</label>
            <input
              {...register('routeNumber')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
              placeholder="e.g. 101A"
            />
            {errors.routeNumber && <p className="text-red-400 text-xs mt-1">{errors.routeNumber.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Route Name</label>
            <input
              {...register('routeName')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
              placeholder="e.g. City Center Express"
            />
            {errors.routeName && <p className="text-red-400 text-xs mt-1">{errors.routeName.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Start Point</label>
            <input
              {...register('startPoint')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
            {errors.startPoint && <p className="text-red-400 text-xs mt-1">{errors.startPoint.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">End Point</label>
            <input
              {...register('endPoint')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
            {errors.endPoint && <p className="text-red-400 text-xs mt-1">{errors.endPoint.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Route Stops</label>
          <div className="space-y-2">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <input
                  {...register(`stops.${index}`)}
                  className="flex-1 px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
                  placeholder={`Stop ${index + 1}`}
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => append('' as any)}
            className="mt-2 text-sm text-indigo-400 flex items-center gap-1 hover:text-indigo-300"
          >
            <Plus className="w-4 h-4" /> Add Stop
          </button>
          {errors.stops && <p className="text-red-400 text-xs mt-1">{errors.stops.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Morning Time</label>
            <input
              type="time"
              {...register('morningTime')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 [color-scheme:dark]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Evening Time</label>
            <input
              type="time"
              {...register('eveningTime')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 [color-scheme:dark]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Total Seats</label>
            <input
              type="number"
              {...register('totalSeats', { valueAsNumber: true })}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Monthly Fee (₹)</label>
            <input
              type="number"
              {...register('monthlyFee', { valueAsNumber: true })}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Driver Name</label>
            <input
              {...register('driverName')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Driver Phone</label>
            <input
              {...register('driverPhone')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Vehicle Number</label>
            <input
              {...register('vehicleNumber')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Status</label>
          <select
            {...register('status', { valueAsNumber: true })}
            className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            {Object.entries(VEHICLE_STATUS_LABELS).map(([val, label]) => (
              <option key={val} value={val}>{label}</option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors disabled:opacity-50"
          >
            {isPending ? 'Saving...' : route ? 'Update Route' : 'Create Route'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
