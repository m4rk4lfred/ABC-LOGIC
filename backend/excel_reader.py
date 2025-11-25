import pandas as pd
import os
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, 'data')

def read_temperature():
    try:
        file_path = os.path.join(DATA_DIR, 'temperature.xlsx')
        print(f"Reading temperature from: {file_path}")
        df = pd.read_excel(file_path)
        return df.to_dict('records')
    except Exception as e:
        print(f"Error reading temperature: {e}")
        return []

def read_air_quality():
    try:
        file_path = os.path.join(DATA_DIR, 'air_quality.xlsx')
        print(f"Reading air quality from: {file_path}")
        df = pd.read_excel(file_path)
        return df.to_dict('records')
    except Exception as e:
        print(f"Error reading air quality: {e}")
        return []

def read_water_level():
    try:
        file_path = os.path.join(DATA_DIR, 'water_level.xlsx')
        print(f"Reading water level from: {file_path}")
        df = pd.read_excel(file_path)
        return df.to_dict('records')
    except Exception as e:
        print(f"Error reading water level: {e}")
        return []