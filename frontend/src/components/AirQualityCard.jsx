import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AirQualityCard = ({ data, analysis }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">💨 Air Quality Index</h2>
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  const chartData = data.map((row, index) => ({
    index: index + 1,
    aqi: row.air_quality_index
  }));

  const getStatusColor = (status) => {
    const colors = {
      'Good': 'text-green-600',
      'Moderate': 'text-yellow-600',
      'Unhealthy for Sensitive Groups': 'text-orange-600',
      'Unhealthy': 'text-red-600',
      'Very Unhealthy': 'text-purple-600'
    };
    return colors[status] || 'text-gray-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">💨 Air Quality Index</h2>
      
      {analysis && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 p-3 rounded">
            <div className="text-xs text-gray-600">Current AQI</div>
            <div className="text-lg font-bold text-green-600">{analysis.mean?.toFixed(0)}</div>
          </div>
          <div className="bg-blue-50 p-3 rounded">
            <div className="text-xs text-gray-600">Min AQI</div>
            <div className="text-lg font-bold text-blue-600">{analysis.min?.toFixed(0)}</div>
          </div>
          <div className="bg-red-50 p-3 rounded">
            <div className="text-xs text-gray-600">Max AQI</div>
            <div className="text-lg font-bold text-red-600">{analysis.max?.toFixed(0)}</div>
          </div>
          <div className="bg-purple-50 p-3 rounded">
            <div className="text-xs text-gray-600">Status</div>
            <div className={`text-lg font-bold ${getStatusColor(analysis.status)}`}>
              {analysis.status}
            </div>
          </div>
        </div>
      )}

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="index" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="aqi" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>

      {analysis && analysis.recommendations && (
        <div className="mt-4 bg-green-50 p-4 rounded">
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

export default AirQualityCard;