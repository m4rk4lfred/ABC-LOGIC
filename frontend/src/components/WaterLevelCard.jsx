import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const WaterLevelCard = ({ data, analysis }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">💧 Water Level Monitor</h2>
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  const chartData = data.map((row, index) => ({
    index: index + 1,
    level: row.water_level
  }));

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">💧 Water Level Monitor</h2>
      
      {analysis && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-cyan-50 p-3 rounded">
            <div className="text-xs text-gray-600">Current</div>
            <div className="text-lg font-bold text-cyan-600">{analysis.mean?.toFixed(1)}%</div>
          </div>
          <div className="bg-blue-50 p-3 rounded">
            <div className="text-xs text-gray-600">Min</div>
            <div className="text-lg font-bold text-blue-600">{analysis.min?.toFixed(1)}%</div>
          </div>
          <div className="bg-indigo-50 p-3 rounded">
            <div className="text-xs text-gray-600">Max</div>
            <div className="text-lg font-bold text-indigo-600">{analysis.max?.toFixed(1)}%</div>
          </div>
          <div className="bg-teal-50 p-3 rounded">
            <div className="text-xs text-gray-600">Status</div>
            <div className="text-lg font-bold text-teal-600">{analysis.status}</div>
          </div>
        </div>
      )}

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="index" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="level" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.6} />
        </AreaChart>
      </ResponsiveContainer>

      {analysis && analysis.recommendations && (
        <div className="mt-4 bg-cyan-50 p-4 rounded">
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

export default WaterLevelCard;