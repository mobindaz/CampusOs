import React from 'react';
import { BusRoute } from '../../../types/bus.types';
import { RouteTableRow } from './RouteTableRow';
import { EmptyState } from '../../../components/shared/EmptyState';
import { Bus } from 'lucide-react';

interface RouteTableProps {
  routes: BusRoute[];
  isLoading: boolean;
  onEdit: (route: BusRoute) => void;
  onDelete: (route: BusRoute) => void;
}

export const RouteTable: React.FC<RouteTableProps> = ({ routes, isLoading, onEdit, onDelete }) => {
  if (isLoading) {
    return (
      <div className="w-full bg-[#1E293B] border border-slate-800 rounded-xl overflow-hidden">
        <div className="p-4 space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex gap-4 animate-pulse">
              <div className="h-12 w-1/4 bg-slate-800 rounded"></div>
              <div className="h-12 w-1/4 bg-slate-800 rounded"></div>
              <div className="h-12 w-1/4 bg-slate-800 rounded"></div>
              <div className="h-12 w-1/4 bg-slate-800 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (routes.length === 0) {
    return (
      <div className="bg-[#1E293B] border border-slate-800 rounded-xl py-12">
        <EmptyState 
          icon={<Bus className="w-12 h-12 text-slate-600" />}
          title="No Routes Found"
          description="We couldn't find any bus routes matching your criteria."
        />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#1E293B] border border-slate-800 rounded-xl overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <th className="px-6 py-4 font-medium">Route</th>
            <th className="px-6 py-4 font-medium">Timings</th>
            <th className="px-6 py-4 font-medium">Seats</th>
            <th className="px-6 py-4 font-medium">Fee / Mo</th>
            <th className="px-6 py-4 font-medium">Driver</th>
            <th className="px-6 py-4 font-medium">Status</th>
            <th className="px-6 py-4 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map((route) => (
            <RouteTableRow 
              key={route.id} 
              route={route} 
              onEdit={onEdit} 
              onDelete={onDelete} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};
