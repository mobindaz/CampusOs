import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Bus, Ticket } from 'lucide-react';
import { TransportStats } from '../components/TransportStats';
import { RouteFilters } from '../components/RouteFilters';
import { RouteTable } from '../components/RouteTable';
import { RouteModal } from '../components/RouteModal';
import { BusPassesTable } from '../components/BusPassesTable';
import { IssuePassModal } from '../components/IssuePassModal';
import { BusPassCardModal } from '../components/BusPassCardModal';
import { ExportTransportMenu } from '../components/ExportTransportMenu';
import { useBusRoutes } from '../hooks/useBusRoutes';
import { useBusPasses } from '../hooks/useBusPasses';
import { useDeleteBusRoute } from '../hooks/useDeleteBusRoute';
import { useUpdatePassStatus } from '../hooks/useUpdatePassStatus';
import { BusRoute, VehicleStatus, BusPass, PassStatus } from '../../../types/bus.types';

export const BusListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'routes' | 'passes'>('routes');
  
  // Routes state
  const [routeSearch, setRouteSearch] = useState('');
  const [routeStatus, setRouteStatus] = useState<VehicleStatus | undefined>();
  const [isRouteModalOpen, setIsRouteModalOpen] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState<BusRoute | null>(null);

  // Passes state
  const [isIssuePassModalOpen, setIsIssuePassModalOpen] = useState(false);
  const [selectedPass, setSelectedPass] = useState<BusPass | null>(null);
  const [isPassCardOpen, setIsPassCardOpen] = useState(false);

  // Hooks
  const { data: routesData, isLoading: routesLoading } = useBusRoutes({
    searchTerm: routeSearch,
    status: routeStatus,
    pageSize: 50
  });
  
  const { data: passesData, isLoading: passesLoading } = useBusPasses({
    pageSize: 50
  });

  const deleteRouteMutation = useDeleteBusRoute();
  const updatePassStatusMutation = useUpdatePassStatus();

  // Route Handlers
  const handleEditRoute = (route: BusRoute) => {
    setSelectedRoute(route);
    setIsRouteModalOpen(true);
  };

  const handleDeleteRoute = (route: BusRoute) => {
    if (window.confirm(`Are you sure you want to delete route ${route.routeNumber}?`)) {
      deleteRouteMutation.mutate(route.id);
    }
  };

  const handleOpenNewRoute = () => {
    setSelectedRoute(null);
    setIsRouteModalOpen(true);
  };

  // Pass Handlers
  const handleViewPass = (pass: BusPass) => {
    setSelectedPass(pass);
    setIsPassCardOpen(true);
  };

  const handlePassStatusChange = (id: string, status: PassStatus) => {
    updatePassStatusMutation.mutate({ id, status });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto min-h-screen bg-[#0F172A] text-slate-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Bus & Transport</h1>
          <p className="text-slate-400 mt-1">Manage college transport routes and student bus passes.</p>
        </div>
        <div className="flex gap-3">
          <ExportTransportMenu />
          {activeTab === 'routes' ? (
            <button
              onClick={handleOpenNewRoute}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium shadow-lg shadow-indigo-500/20"
            >
              <Plus className="w-4 h-4" /> Add Route
            </button>
          ) : (
            <button
              onClick={() => setIsIssuePassModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors font-medium shadow-lg shadow-cyan-500/20"
            >
              <Plus className="w-4 h-4" /> Issue Pass
            </button>
          )}
        </div>
      </div>

      <TransportStats />

      {/* Tabs */}
      <div className="flex border-b border-slate-800 mb-6">
        <button
          className={`flex items-center gap-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors ${
            activeTab === 'routes' 
              ? 'border-indigo-500 text-indigo-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
          onClick={() => setActiveTab('routes')}
        >
          <Bus className="w-4 h-4" /> Bus Routes
        </button>
        <button
          className={`flex items-center gap-2 px-6 py-3 border-b-2 font-medium text-sm transition-colors ${
            activeTab === 'passes' 
              ? 'border-cyan-500 text-cyan-400' 
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
          onClick={() => setActiveTab('passes')}
        >
          <Ticket className="w-4 h-4" /> Student Passes
        </button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {activeTab === 'routes' ? (
          <motion.div
            key="routes"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <RouteFilters 
              searchTerm={routeSearch}
              onSearchChange={setRouteSearch}
              statusFilter={routeStatus}
              onStatusChange={setRouteStatus}
            />
            <RouteTable 
              routes={routesData?.items || []} 
              isLoading={routesLoading}
              onEdit={handleEditRoute}
              onDelete={handleDeleteRoute}
            />
          </motion.div>
        ) : (
          <motion.div
            key="passes"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
          >
            <BusPassesTable 
              passes={passesData?.items || []}
              isLoading={passesLoading}
              onViewPass={handleViewPass}
              onStatusChange={handlePassStatusChange}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <RouteModal 
        isOpen={isRouteModalOpen} 
        onClose={() => setIsRouteModalOpen(false)} 
        route={selectedRoute}
      />
      <IssuePassModal
        isOpen={isIssuePassModalOpen}
        onClose={() => setIsIssuePassModalOpen(false)}
      />
      <BusPassCardModal
        isOpen={isPassCardOpen}
        onClose={() => setIsPassCardOpen(false)}
        pass={selectedPass}
      />
    </div>
  );
};
