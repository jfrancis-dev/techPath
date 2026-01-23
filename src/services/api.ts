import type { AssessmentPayload, AnalysisResult } from '../types';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || 'Backend API error');
  }
  return response.json();
};

export const api = {
  /**
   * Submits an assessment to the backend for analysis.
   * Returns the generated session ID.
   */
  submitAssessment: async (payload: AssessmentPayload): Promise<{ sessionId: string }> => {
    const response = await fetch(`${BACKEND_URL}/api/assessments`, { // <-- Added /api
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    return handleResponse(response);
  },

  /**
   * Fetches the result of a given session ID from the backend.
   * Throws an error if the session is not found.
   */
  getResults: async (sessionId: string): Promise<AnalysisResult> => {
    const response = await fetch(`${BACKEND_URL}/api/assessments/${sessionId}`, { // <-- Added /api
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    return handleResponse(response);
  },
};
