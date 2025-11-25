import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

export const fetchAllData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/data`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const analyzeData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/analyze`);
    return response.data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};