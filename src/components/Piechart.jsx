
import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useActivityLog } from "./Activitylogcontext";

const COLORS = [
  "#FF8042", 
  "#00C49F", 
  "#0088FE", 
  "#FFBB28", 
  "#AA66CC", 
  "#FF4444", 
  "#33B5E5", 
];

const Piechart = () => {
  const { logs = [] } = useActivityLog();


  const pieData = useMemo(() => {
    const categoryCount = {};

    logs.forEach((log) => {
      const message = log.message;
      categoryCount[message] = (categoryCount[message] || 0) + 1;
    });

    return Object.entries(categoryCount).map(([message, count]) => ({
      name: message,
      value: count,
    }));
  }, [logs]);

  if (pieData.length === 0) {
    return <div className="text-gray-400 text-sm">No data to display in pie chart.</div>;
  }

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Piechart;
