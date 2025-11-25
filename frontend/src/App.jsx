import React, { useState, useEffect } from 'react';
import './App.css';
import { fetchAllData, analyzeData } from './api';
import TemperatureCard from './components/TemperatureCard';
import AirQualityCard from './components/AirQualityCard';
import WaterLevelCard from './components/WaterLevelCard';
import SummaryResult from './components/SummaryResult';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [allData, setAllData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllData();
      const analysisResult = await analyzeData();
      
      setAllData(data);
      setAnalysis(analysisResult);
      setLastUpdate(new Date().toLocaleString());
    } catch (err) {
      setError(err.message || 'Failed to load data');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                IoT Monitoring System
              </h1>
              <p className="text-gray-600">
                Real-time environmental data analysis and optimization
              </p>
            </div>
            <button
              onClick={loadData}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Refresh Data'}
            </button>
          </div>
          {lastUpdate && (
            <p className="text-sm text-gray-500 mt-4">
              Last updated: {lastUpdate}
            </p>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-8">
            <strong className="font-bold">Error: </strong>
            <span>{error}</span>
            <div className="mt-2 text-sm">
              <p>Make sure to:</p>
              <ul className="list-disc list-inside ml-4">
                <li>Start the backend server: <code className="bg-red-200 px-2 py-1 rounded">python backend/app.py</code></li>
                <li>Check that Excel files exist in the data/ folder</li>
                <li>Verify backend is running on http://localhost:5000</li>
              </ul>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && !allData && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading data...</p>
          </div>
        )}

        {/* Data Cards */}
        {allData && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <TemperatureCard 
              data={allData.temperature} 
              analysis={analysis?.temperature}
            />
            <AirQualityCard 
              data={allData.air_quality} 
              analysis={analysis?.air_quality}
            />
            <WaterLevelCard 
              data={allData.water_level} 
              analysis={analysis?.water_level}
            />
          </div>
        )}

        {/* Summary */}
        {analysis && (
          <SummaryResult analysis={analysis} />
        )}
      </div>
    </div>
  );
}

export default App;