import type { AssessmentPayload, AnalysisResult } from '../types';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

const handleResponse = async (response: Response) => {
  if (response.status === 204) return null;
  
  if (!response.ok) {
    const text = await response.text();
    // If the error is a 401, it often triggers CORS issues because the 
    // Access-Control-Allow-Origin header is missing on error responses.
    if (response.status === 401) {
      throw new Error('Session expired or unauthorized. Please log in again.');
    }
    throw new Error(text || `Backend API error: ${response.status}`);
  }
  return response.json();
};

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

export const api = {
  /**
   * Submits an assessment to the backend for analysis.
   */
  submitAssessment: async (payload: AssessmentPayload): Promise<{ sessionId: string }> => {
    const response = await fetch(`${BACKEND_URL}/api/assessments`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    return handleResponse(response);
  },

  /**
   * Fetches the result of a given session ID from the backend.
   */
  getResults: async (sessionId: string): Promise<AnalysisResult> => {
    const response = await fetch(`${BACKEND_URL}/api/assessments/${sessionId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    return handleResponse(response);
  },

  /**
   * Fetches the latest assessment result for a specific user ID.
   * Updated to include the userId parameter as required by the backend @GetMapping("/latest").
   */
  getLatestResult: async (userId: number): Promise<any> => {
    const response = await fetch(`${BACKEND_URL}/api/assessments/latest?userId=${userId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    return handleResponse(response);
  }
};