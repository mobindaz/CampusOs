import React from 'react';
import { motion } from 'framer-motion';

export interface Column<T> {
  key: string;
  header: React.ReactNode;
  width?: string;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading: boolean;
  emptyState?: React.ReactNode;
  onRowClick?: (row: T) => void;
}

export function DataTable<T extends { id?: string | number }>({
  columns,
  data,
  isLoading,
  emptyState,
  onRowClick
}: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#172033] border-b border-white/10">
            {columns.map((col, idx) => (
              <th 
                key={col.key || idx} 
                className="px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap"
                style={{ width: col.width }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-[#1E293B]">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <tr key={`skeleton-${i}`} className="border-b border-white/5 last:border-0">
                {columns.map((col, idx) => (
                  <td key={idx} className="px-4 py-4">
                    <div className="h-4 bg-white/5 rounded animate-pulse w-2/3"></div>
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="p-0">
                {emptyState || (
                  <div className="p-8 text-center text-gray-400">No data available</div>
                )}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <motion.tr
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: rowIdx * 0.02 }}
                key={row.id || rowIdx}
                onClick={() => onRowClick?.(row)}
                className={`border-b border-white/5 last:border-0 transition-colors ${onRowClick ? 'cursor-pointer hover:bg-white/5' : ''}`}
              >
                {columns.map((col, idx) => (
                  <td key={col.key || idx} className="px-4 py-3 whitespace-nowrap text-sm text-gray-300">
                    {col.render ? col.render(row) : (row as any)[col.key]}
                  </td>
                ))}
              </motion.tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
