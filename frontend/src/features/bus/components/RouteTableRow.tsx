import React from 'react';
import { MoreHorizontal, Edit, Trash2, MapPin, Clock } from 'lucide-react';
import { BusRoute, getVehicleStatusColor, VEHICLE_STATUS_LABELS } from '../../../types/bus.types';
import { cn } from '../../../lib/cn';
import { Link } from 'react-router-dom';

interface RouteTableRowProps {
  route: BusRoute;
  onEdit: (route: BusRoute) => void;
  onDelete: (route: BusRoute) => void;
}

export const RouteTableRow: React.FC<RouteTableRowProps> = ({ route, onEdit, onDelete }) => {
  return (
    <tr className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors group">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-semibold text-xs whitespace-nowrap">
            #{route.routeNumber}
          </div>
          <div>
            <Link to={`/transport/routes/${route.id}`} className="font-medium text-slate-200 hover:text-indigo-400 transition-colors">
              {route.routeName}
            </Link>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[200px]">{route.startPoint} ➝ {route.endPoint}</span>
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-slate-300">
          <div className="flex items-center gap-1.5 mb-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>M: {route.morningTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>E: {route.eveningTime}</span>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-slate-300">
        <div><span className="text-slate-200 font-medium">{route.availableSeats}</span> / {route.totalSeats}</div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 mt-1.5">
          <div 
            className="bg-cyan-500 h-1.5 rounded-full" 
            style={{ width: `${Math.max(0, Math.min(100, ((route.totalSeats - route.availableSeats) / route.totalSeats) * 100))}%` }}
          />
        </div>
      </td>
      <td className="px-6 py-4 text-sm font-medium text-slate-200">
        ₹{route.monthlyFee.toLocaleString()}
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-slate-200">{route.driverName}</div>
        <div className="text-xs text-slate-500">{route.driverPhone}</div>
      </td>
      <td className="px-6 py-4">
        <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border", getVehicleStatusColor(route.status))}>
          {VEHICLE_STATUS_LABELS[route.status]}
        </span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(route)}
            className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(route)}
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};
