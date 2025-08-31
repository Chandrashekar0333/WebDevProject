import React, { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#4C1D95", "#D1D5DB"]; 

const Quickreport = ({ features }) => {
  const data = useMemo(() => {
    const count = { Yes: 0, No: 0 };
    if (features) {
      features.forEach((f) => {
        count[f?.pdf] = (count[f?.pdf] || 0) + 1;
      });
    }

    return [
      { name: "Supports PDF", value: count.Yes },
      { name: "Doesn't Support PDF", value: count.No },
    ];
  }, [features]);

  if (!features || features.length === 0) return null;

  return (
    <div className="w-[300px] h-[300px] bg-white rounded-xl shadow-md p-4">
      <h2 className="text-lg font-semibold text-purple-700 mb-2">
        📊 PDF Export Support
      </h2>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Quickreport;
