import excel_reader
import numpy as np

def analyze_all_data():
    """Analyze all sensor data"""
    try:
        temp_data = excel_reader.read_temperature()
        air_data = excel_reader.read_air_quality()
        water_data = excel_reader.read_water_level()
        
        return {
            'temperature': analyze_metric(temp_data, 'temperature'),
            'air_quality': analyze_metric(air_data, 'air_quality'),
            'water_level': analyze_metric(water_data, 'water_level'),
            'overall_status': 'Normal'
        }
    except Exception as e:
        print(f"Error in analysis: {e}")
        return {}

def analyze_metric(data, metric_type='value'):
    """Analyze a specific metric"""
    if not data:
        return {'min': 0, 'max': 0, 'avg': 0, 'trend': 'stable', 'status': 'No Data'}
    
    # Extract values - handle both 'value' column and specific metric columns
    values = []
    for d in data:
        if 'value' in d:
            values.append(d['value'])
        elif metric_type in d:
            values.append(d[metric_type])
    
    if not values:
        return {'min': 0, 'max': 0, 'avg': 0, 'trend': 'stable', 'status': 'No Data'}
    
    avg = round(np.mean(values), 2)
    
    # Determine status based on metric type
    if metric_type == 'temperature':
        status = _get_temp_status(avg)
    elif metric_type == 'air_quality':
        status = _get_aqi_status(avg)
    elif metric_type == 'water_level':
        status = _get_water_status(avg)
    else:
        status = 'Normal'
    
    return {
        'min': round(min(values), 2),
        'max': round(max(values), 2),
        'avg': avg,
        'median': round(np.median(values), 2),
        'std': round(np.std(values), 2),
        'trend': 'stable',
        'status': status
    }

def _get_temp_status(temp):
    """Get temperature status"""
    if temp < 15:
        return 'Cold'
    elif temp < 25:
        return 'Optimal'
    elif temp < 30:
        return 'Warm'
    else:
        return 'Hot'

def _get_aqi_status(aqi):
    """Get air quality status"""
    if aqi <= 50:
        return 'Good'
    elif aqi <= 100:
        return 'Moderate'
    elif aqi <= 150:
        return 'Unhealthy for Sensitive'
    elif aqi <= 200:
        return 'Unhealthy'
    else:
        return 'Very Unhealthy'

def _get_water_status(level):
    """Get water level status"""
    if level < 30:
        return 'Low'
    elif level < 70:
        return 'Normal'
    elif level < 90:
        return 'High'
    else:
        return 'Critical'

class DataOptimizer:
    """Simple analysis and optimization for sensor data"""
    
    @staticmethod
    def analyze_temperature(data):
        """Analyze temperature data"""
        return analyze_metric(data, 'temperature')
    
    @staticmethod
    def analyze_air_quality(data):
        """Analyze air quality data"""
        return analyze_metric(data, 'air_quality')
    
    @staticmethod
    def analyze_water_level(data):
        """Analyze water level data"""
        return analyze_metric(data, 'water_level')