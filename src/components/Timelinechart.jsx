import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';
import { useLocationContext } from './Locationcontext';

const Timelinechart = () => {
  const { savedLocations } = useLocationContext();
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');

  
    const labels = savedLocations.map(loc => 
  new Date(loc.timestamp).toLocaleString([], { dateStyle: "short", timeStyle: "short" })
);

chartInstance.current = new Chart(ctx, {
  type: 'line',
  data: {
    labels,
    datasets: [{
      label: 'Locations Over Time',
      data: savedLocations.map((_, index) => index + 1),
      borderColor: 'rgba(139,92,246,1)',
      backgroundColor: 'rgba(139,92,246,0.3)',
      tension: 0.3,
      fill: true,
    }]
  },
  options: {
    scales: {
      x: { type: "category", ticks: { color: "black" }, grid: { color: "#6b21a8" } },
      y: { ticks: { color: "black" }, grid: { color: "#6b21a8" } }
    }
  }
});


    return () => {
      if (chartInstance.current) chartInstance.current.destroy();
    };
  }, [savedLocations]);

  return (
    <div style={{ width: "400px", height: "400px" }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default Timelinechart;
