"use client";

import { useRef } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function HeatmapChart() {
  const chartRef = useRef<any>(null);

  const data = {
    labels: ["GBP", "USD", "EUR", "CAD", "AUD", "NZD", "CHF", "JPY"],
    datasets: [
      {
        label: "Currency Strength Meter",
        data: [8.5, 6.2, 4.1, 1.5, -2.1, -3.5, -5.0, -8.2],
        backgroundColor: function (context: any) {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) {
            return null;
          }

          const value = context.raw;
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.bottom,
            0,
            chartArea.top
          );

          if (value > 0) {
            gradient.addColorStop(0, "#14532d");
            gradient.addColorStop(1, "#4ade80");
          } else {
            gradient.addColorStop(0, "#7f1d1d");
            gradient.addColorStop(1, "#f87171");
          }

          return gradient;
        },
        borderRadius: 4,
        borderWidth: 1,
        borderColor: function (context: any) {
          return context.raw > 0 ? "#22c55e" : "#ef4444";
        },
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `Strength: ${context.raw}`;
          },
        },
      },
    },
    scales: {
      y: {
        grid: {
          color: "rgba(0,0,0,0.05)",
        },
        ticks: {
          color: "#064e3b",
        },
        beginAtZero: true,
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#d97706",
          font: {
            weight: "bold",
          },
        },
      },
    },
  };

  return <Bar ref={chartRef} data={data} options={options} />;
}
