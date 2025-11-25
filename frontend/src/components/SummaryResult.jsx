import React from 'react';

const SummaryResult = ({ analysis }) => {
  if (!analysis) {
    return null;
  }

  const getOverallStatus = () => {
    const statuses = [];
    if (analysis.temperature) statuses.push(analysis.temperature.status);
    if (analysis.air_quality) statuses.push(analysis.air_quality.status);
    if (analysis.water_level) statuses.push(analysis.water_level.status);

    const criticalStates = ['Hot', 'Very Unhealthy', 'Critical'];
    const warningStates = ['Warm', 'Unhealthy', 'High'];

    if (statuses.some(s => criticalStates.includes(s))) {
      return { status: 'Critical', color: 'bg-red-100 text-red-800', icon: '⚠️' };
    }
    if (statuses.some(s => warningStates.includes(s))) {
      return { status: 'Warning', color: 'bg-yellow-100 text-yellow-800', icon: '⚡' };
    }
    return { status: 'Normal', color: 'bg-green-100 text-green-800', icon: '✅' };
  };

  const overall = getOverallStatus();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 System Summary</h2>
      
      <div className={`${overall.color} p-6 rounded-lg mb-6 text-center`}>
        <div className="text-4xl mb-2">{overall.icon}</div>
        <div className="text-xl font-bold">Overall Status: {overall.status}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {analysis.temperature && (
          <div className="border border-gray-200 p-4 rounded-lg">
            <div className="font-semibold text-gray-700 mb-2">🌡️ Temperature</div>
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {analysis.temperature.mean?.toFixed(1)}°C
            </div>
            <div className="text-sm text-gray-600">{analysis.temperature.status}</div>
          </div>
        )}

        {analysis.air_quality && (
          <div className="border border-gray-200 p-4 rounded-lg">
            <div className="font-semibold text-gray-700 mb-2">💨 Air Quality</div>
            <div className="text-2xl font-bold text-green-600 mb-1">
              {analysis.air_quality.mean?.toFixed(0)}
            </div>
            <div className="text-sm text-gray-600">{analysis.air_quality.status}</div>
          </div>
        )}

        {analysis.water_level && (
          <div className="border border-gray-200 p-4 rounded-lg">
            <div className="font-semibold text-gray-700 mb-2">💧 Water Level</div>
            <div className="text-2xl font-bold text-cyan-600 mb-1">
              {analysis.water_level.mean?.toFixed(1)}%
            </div>
            <div className="text-sm text-gray-600">{analysis.water_level.status}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryResult;