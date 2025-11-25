import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TemperatureCard = ({ data, analysis }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">🌡️ Temperature Monitor</h2>
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  const chartData = data.map((row, index) => ({
    index: index + 1,
    temperature: row.temperature
  }));

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">🌡️ Temperature Monitor</h2>
      
      {analysis && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-3 rounded">
            <div className="text-xs text-gray-600">Current</div>
            <div className="text-lg font-bold text-blue-600">{analysis.mean?.toFixed(1)}°C</div>
          </div>
          <div className="bg-green-50 p-3 rounded">
            <div className="text-xs text-gray-600">Min</div>
            <div className="text-lg font-bold text-green-600">{analysis.min?.toFixed(1)}°C</div>
          </div>
          <div className="bg-orange-50 p-3 rounded">
            <div className="text-xs text-gray-600">Max</div>
            <div className="text-lg font-bold text-orange-600">{analysis.max?.toFixed(1)}°C</div>
          </div>
          <div className="bg-purple-50 p-3 rounded">
            <div className="text-xs text-gray-600">Status</div>
            <div className="text-lg font-bold text-purple-600">{analysis.status}</div>
          </div>
        </div>
      )}

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="index" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="temperature" stroke="#3b82f6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>

      {analysis && analysis.recommendations && (
        <div className="mt-4 bg-blue-50 p-4 rounded">
          <div className="text-sm font-semibold text-gray-700 mb-2">Recommendations:</div>
          <ul className="text-sm text-gray-600 space-y-1">
            {analysis.recommendations.map((rec, idx) => (
              <li key={idx}>• {rec}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TemperatureCard;