import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import type { Diagnosis } from '../../types/patient';
import { ChevronDown, ArrowDown, ArrowUp } from 'lucide-react';
import heart from '../../assets/HeartBPM.svg';
import lungs from '../../assets/respiratory_rate.svg';
import temperature from '../../assets/temperature.svg';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const DiagnosisHistory = ({ history }: { history: Diagnosis[] }) => {
  // Take last 6 months for the chart
  const recentHistory = history.slice(0, 6).reverse();
  const latest = history[0];

  const data = {
    labels: recentHistory.map(h => `${h.month.substring(0, 3)}, ${h.year}`),
    datasets: [
      {
        label: 'Systolic',
        data: recentHistory.map(h => h.blood_pressure.systolic.value),
        borderColor: '#E66FD2',
        backgroundColor: '#E66FD2',
        tension: 0.4,
      },
      {
        label: 'Diastolic',
        data: recentHistory.map(h => h.blood_pressure.diastolic.value),
        borderColor: '#8C6FE6',
        backgroundColor: '#8C6FE6',
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="bg-white rounded-2xl p-5 ">
      <h2 className="text-2xl font-extrabold text-dark-navy mb-6">Diagnosis History</h2>
      
      {/* Blood Pressure Chart Section */}
      <div className="bg-[#F4F0FA] rounded-xl p-4 flex flex-col md:flex-row gap-6 mb-5">
        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-dark-navy">Blood Pressure</h3>
            <span className="text-sm flex items-center gap-1">Last 6 months <ChevronDown size={16}/></span>
          </div>
          <Line
            data={data}
            options={{
              plugins: { legend: { display: false } },
              scales: {
                x: { grid: { display: false } },
                y: { min: 60, max: 180, grid: { display: true } },
              },
            }}
          />
        </div>
        
        <div className="w-full md:w-48 space-y-4">
          <div className="border-b border-gray-300 pb-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-[#E66FD2]"></div>
              <span className="font-bold text-sm">Systolic</span>
            </div>
            <p className="text-2xl font-bold text-dark-navy">{latest.blood_pressure.systolic.value}</p>
            <p className="text-xs flex items-center gap-1 mt-1">
              <ArrowUp size={12} fill="currentColor"/> {latest.blood_pressure.systolic.levels}
            </p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-[#8C6FE6]"></div>
              <span className="font-bold text-sm">Diastolic</span>
            </div>
            <p className="text-2xl font-bold text-dark-navy">{latest.blood_pressure.diastolic.value}</p>
            <p className="text-xs flex items-center gap-1 mt-1">
              <ArrowDown size={12} fill="currentColor"/> {latest.blood_pressure.diastolic.levels}
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-3 gap-4">
        <MetricCard title="Respiratory Rate" value={`${latest.respiratory_rate.value} bpm`} status={latest.respiratory_rate.levels} color="bg-[#E0F3FA]" icon={<img src={lungs} alt="lungs" />} />
        <MetricCard title="Temperature" value={`${latest.temperature.value}°F`} status={latest.temperature.levels} color="bg-[#FFE6E9]" icon={<img src={temperature} alt="temperature" />} />
        <MetricCard title="Heart Rate" value={`${latest.heart_rate.value} bpm`} status={latest.heart_rate.levels} color="bg-[#FFE6F1]" icon={<img src={heart} alt="heart" />} />
      </div>
    </div>
  );
};

interface MetricCardProps {
  title: string;
  value: string;
  status: string;
  color: string;
  icon: React.ReactNode;
}

const MetricCard = ({ title, value, status, color, icon }: MetricCardProps) => (
  <div className={`${color} p-4 rounded-xl`}>
    <div className="text-3xl mb-2">{icon}</div>
    <p className="text-sm font-medium">{title}</p>
    <p className="text-2xl font-extrabold my-1">{value}</p>
    <p className="text-xs mt-3 flex items-center gap-1">{status}</p>
  </div>
);

export default DiagnosisHistory;