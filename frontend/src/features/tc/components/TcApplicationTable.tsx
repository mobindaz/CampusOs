import React from 'react';
import { TcApplication } from '../../../types/tc.types';

export function TcApplicationTable({ applications }: { applications: TcApplication[] }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left text-sm text-gray-400">
        <thead className="text-xs text-gray-300 uppercase bg-gray-800">
          <tr>
            <th className="px-6 py-3">App #</th>
            <th className="px-6 py-3">Student Name</th>
            <th className="px-6 py-3">Status</th>
            <th className="px-6 py-3">Progress</th>
            <th className="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map(app => (
            <tr key={app.id} className="border-b border-gray-700 bg-[#1E293B]">
              <td className="px-6 py-4 font-medium text-white">{app.applicationNumber}</td>
              <td className="px-6 py-4">{app.studentName}</td>
              <td className="px-6 py-4">{app.status}</td>
              <td className="px-6 py-4">
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                  <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: `${app.progressPercentage}%` }}></div>
                </div>
              </td>
              <td className="px-6 py-4"><button className="text-indigo-400 hover:underline">View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
