from flask import Flask, jsonify
from flask_cors import CORS
import excel_reader
import optimizer

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})  # Allow all origins for development

print("Starting IoT Monitoring Backend...")

@app.route('/api/data', methods=['GET'])
def get_all_data():
    try:
        data = {
            'temperature': excel_reader.read_temperature(),
            'air_quality': excel_reader.read_air_quality(),
            'water_level': excel_reader.read_water_level()
        }
        print(f"Data loaded successfully")
        return jsonify(data)
    except Exception as e:
        print(f"Error in /api/data: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze', methods=['GET'])
def analyze():
    try:
        analysis = optimizer.analyze_all_data()
        return jsonify(analysis)
    except Exception as e:
        print(f"Error in /api/analyze: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("Backend running on http://localhost:5000")
    app.run(debug=True, port=5000, host='0.0.0.0')