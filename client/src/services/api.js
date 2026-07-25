import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Triggers full website audit for a given URL.
 * @param {string} url 
 * @returns {Promise<Object>}
 */
export const auditWebsite = async (url) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/audit`, { url });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || 'Audit failed');
    }
    throw new Error(error.message || 'Network error occurred while analyzing the site.');
  }
};
