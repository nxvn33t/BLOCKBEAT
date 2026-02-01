import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const Sparkline = ({ data, isPositive }) => {
  return (
    <div className="w-24 h-10">
      <Line
        data={{
          labels: data.map((_, i) => i),
          datasets: [{
            data: data,
            borderColor: isPositive ? '#4ade80' : '#f87171',
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.1
          }]
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false }, tooltip: { enabled: false } },
          scales: { x: { display: false }, y: { display: false } }
        }}
      />
    </div>
  );
};
export default Sparkline;