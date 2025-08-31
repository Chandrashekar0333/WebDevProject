
import React from "react";
import { useActivityLog } from "./Activitylogcontext";

const Notifications = () => {
  const { logs = [] } = useActivityLog(); 
  return (
    <div className="p-2 text-sm max-h-40 overflow-y-auto">
      {logs.length === 0 ? (
        <div>No notifications yet</div>
      ) : (
       
        <table className=" divide-y divide-violet-600 bg-violet-950 shadow-md shadow-violet-500/20 rounded-xl overflow-hidden">
          <thead className="bg-violet-900 text-violet-100">
            <tr>
              <th className="px-4 py-2 text-left">Time</th>
              <th className="px-4 py-2 text-left">Report Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-violet-600 text-violet-100">
            {logs.map((log, index) => (
              <tr key={index} className="hover:bg-violet-800">
                <td className="px-4 py-2">{log.time}</td>
                <td className="px-4 py-2">{log.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Notifications;
