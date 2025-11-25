import pandas as pd
from datetime import datetime, timedelta
import random
import os

os.makedirs('data', exist_ok=True)

base_time = datetime.now() - timedelta(hours=24)
timestamps = [base_time + timedelta(minutes=i*10) for i in range(144)]

# Temperature
pd.DataFrame({
    'timestamp': timestamps,
    'value': [random.uniform(20, 30) for _ in range(144)]
}).to_excel('data/temperature.xlsx', index=False)
print("✅ Created temperature.xlsx")

# Air Quality
pd.DataFrame({
    'timestamp': timestamps,
    'value': [random.uniform(50, 300) for _ in range(144)]
}).to_excel('data/air_quality.xlsx', index=False)
print("✅ Created air_quality.xlsx")

# Water Level
pd.DataFrame({
    'timestamp': timestamps,
    'value': [random.uniform(30, 90) for _ in range(144)]
}).to_excel('data/water_level.xlsx', index=False)
print("✅ Created water_level.xlsx")

print("\n🎉 All Excel files created successfully!")