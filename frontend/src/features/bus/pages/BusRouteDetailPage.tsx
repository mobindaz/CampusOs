import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, User, Phone, Bus, Clock, ShieldCheck } from 'lucide-react';
import { useBusRoute } from '../hooks/useBusRoute';
import { getVehicleStatusColor, VEHICLE_STATUS_LABELS } from '../../../types/bus.types';
import { cn } from '../../../lib/cn';
import { motion } from 'framer-motion';

export const BusRouteDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: route, isLoading, error } = useBusRoute(id || '');

  if (isLoading) {
    return <div className="p-8 text-center text-slate-400">Loading route details...</div>;
  }

  if (error || !route) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-xl font-semibold text-slate-200">Route not found</h2>
        <Link to="/transport" className="text-indigo-400 hover:underline mt-4 inline-block">Back to Transport</Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto min-h-screen bg-[#0F172A] text-slate-200">
      <div className="mb-6">
        <Link to="/transport" className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to routes
        </Link>
      </div>

      {/* Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6 md:p-8 mb-6"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold tracking-wider">
                {route.routeNumber}
              </span>
              <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border", getVehicleStatusColor(route.status))}>
                {VEHICLE_STATUS_LABELS[route.status]}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">{route.routeName}</h1>
            <p className="text-slate-400 flex items-center gap-2">
              <MapPin className="w-4 h-4" /> {route.startPoint} to {route.endPoint}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 flex-1 min-w-[140px]">
              <p className="text-slate-400 text-xs uppercase font-semibold mb-1">Morning</p>
              <p className="text-xl font-medium text-slate-200 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" /> {route.morningTime}
              </p>
            </div>
            <div className="bg-[#0F172A] p-4 rounded-xl border border-slate-800 flex-1 min-w-[140px]">
              <p className="text-slate-400 text-xs uppercase font-semibold mb-1">Evening</p>
              <p className="text-xl font-medium text-slate-200 flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" /> {route.eveningTime}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col - Stops Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-6">Route Stops</h2>
            <div className="relative pl-4 space-y-8 before:absolute before:inset-0 before:ml-[15px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-slate-800">
              {route.stops.map((stop, index) => (
                <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 border-4 border-[#1E293B] shadow absolute left-0 md:left-1/2 -translate-x-1/2 z-10 group-hover:border-indigo-500 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-slate-400 group-hover:bg-indigo-500" />
                  </div>
                  <div className="ml-8 md:ml-0 md:w-[calc(50%-2rem)] md:px-4">
                    <div className="p-4 bg-[#0F172A] border border-slate-800 rounded-xl group-hover:border-slate-700 transition-colors">
                      <h3 className="font-medium text-slate-200">{stop}</h3>
                      <p className="text-xs text-slate-500 mt-1">Stop {index + 1}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Col - Info Cards */}
        <div className="space-y-6">
          {/* Driver Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6"
          >
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Assigned Driver</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center border border-indigo-500/20">
                <User className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <p className="font-medium text-slate-200">{route.driverName}</p>
                <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                  <Phone className="w-3.5 h-3.5" /> {route.driverPhone}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Vehicle Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1E293B] border border-slate-800 rounded-2xl p-6"
          >
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Vehicle Details</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center border border-cyan-500/20">
                <Bus className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <p className="font-medium text-slate-200">{route.vehicleNumber}</p>
                <p className="text-sm text-slate-400 flex items-center gap-1 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Registered
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Total Capacity</span>
                <span className="font-medium text-slate-200">{route.totalSeats} seats</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-400">Available</span>
                <span className={cn("font-medium", route.availableSeats < 5 ? "text-amber-400" : "text-emerald-400")}>
                  {route.availableSeats} seats
                </span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2 mt-2">
                <div 
                  className={cn("h-2 rounded-full", route.availableSeats < 5 ? "bg-amber-400" : "bg-emerald-400")}
                  style={{ width: `${((route.totalSeats - route.availableSeats) / route.totalSeats) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>

          {/* Fees Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 border border-indigo-500/20 rounded-2xl p-6"
          >
            <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-2">Monthly Fee</h3>
            <p className="text-3xl font-bold text-white">₹{route.monthlyFee.toLocaleString()}</p>
            <p className="text-sm text-slate-400 mt-2">Per student / month</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
