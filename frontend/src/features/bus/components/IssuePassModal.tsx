import React from 'react';
import { useForm as useRHForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { IssueBusPassRequest } from '../../../types/bus.types';
import { issueBusPassSchema, IssueBusPassFormValues } from '../schemas/bus.schema';
import { Modal } from '../../../components/shared/Modal';
import { useIssueBusPass } from '../hooks/useIssueBusPass';
import { useBusRoutes } from '../hooks/useBusRoutes';

interface IssuePassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IssuePassModal: React.FC<IssuePassModalProps> = ({ isOpen, onClose }) => {
  const mutation = useIssueBusPass();
  const { data: routesData } = useBusRoutes({ pageSize: 100 });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useRHForm<IssueBusPassFormValues>({
    resolver: zodResolver(issueBusPassSchema),
    defaultValues: {
      fareAmount: 0
    }
  });

  const selectedRouteId = watch('routeId');
  const selectedRoute = routesData?.items.find(r => r.id === selectedRouteId);

  const onSubmit = (data: IssueBusPassFormValues) => {
    mutation.mutate(data, {
      onSuccess: () => {
        onClose();
      }
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Issue Bus Pass">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Student ID / Enrollment Number</label>
          <input
            {...register('studentId')}
            className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            placeholder="e.g. STU12345"
          />
          {errors.studentId && <p className="text-red-400 text-xs mt-1">{errors.studentId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Select Route</label>
          <select
            {...register('routeId')}
            className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="">-- Select Route --</option>
            {routesData?.items.map(route => (
              <option key={route.id} value={route.id}>
                {route.routeName} ({route.routeNumber}) - ₹{route.monthlyFee}/mo
              </option>
            ))}
          </select>
          {errors.routeId && <p className="text-red-400 text-xs mt-1">{errors.routeId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Pickup Stop</label>
          <select
            {...register('pickupStop')}
            className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
            disabled={!selectedRoute}
          >
            <option value="">-- Select Stop --</option>
            {selectedRoute?.stops.map(stop => (
              <option key={stop} value={stop}>{stop}</option>
            ))}
          </select>
          {errors.pickupStop && <p className="text-red-400 text-xs mt-1">{errors.pickupStop.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Valid From</label>
            <input
              type="date"
              {...register('validFrom')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 [color-scheme:dark]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Valid To</label>
            <input
              type="date"
              {...register('validTo')}
              className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500 [color-scheme:dark]"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Total Fare Amount (₹)</label>
          <input
            type="number"
            {...register('fareAmount', { valueAsNumber: true })}
            className="w-full px-3 py-2 bg-[#0F172A] border border-slate-700 rounded-lg text-slate-200 focus:outline-none focus:border-indigo-500"
          />
          {errors.fareAmount && <p className="text-red-400 text-xs mt-1">{errors.fareAmount.message}</p>}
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
            disabled={mutation.isPending}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors disabled:opacity-50"
          >
            {mutation.isPending ? 'Issuing...' : 'Issue Pass'}
          </button>
        </div>
      </form>
    </Modal>
  );
};
