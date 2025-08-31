import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const ActivityLogContext = createContext();

export const useActivityLog = () => useContext(ActivityLogContext);

export const ActivityLogProvider = ({ children }) => {
  const [logs, setLogs] = useState(()=>{
    const saved=localStorage.getItem("activitylogs")
    return saved?JSON.parse(saved):[];
  });

  useEffect(()=>{
    localStorage.setItem("activitylogs",JSON.stringify(logs))
  })
 
  const addLog = useCallback((message) => {  // <-- useCallback ensures stable reference
    setLogs((prev) => [...prev, { message, time: new Date().toLocaleTimeString() }]);
  }, []);

  return (
    <ActivityLogContext.Provider value={{ logs, addLog }}>
      {children}
    </ActivityLogContext.Provider>
  );
};