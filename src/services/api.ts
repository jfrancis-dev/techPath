import type { AssessmentPayload, AnalysisResult } from '../types';
import { request } from './http';

export interface LatestAssessment {
  id: number;
  userId: number;
  createdAt: string;
  analysisResult: AnalysisResult;
}

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export const api = {
  submitAssessment(payload: AssessmentPayload) {
    return request<{ sessionId: string }>('/api/assessments', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
  },

  getResults(sessionId: string) {
    return request<AnalysisResult>(`/api/assessments/${encodeURIComponent(sessionId)}`, {
      headers: getAuthHeaders(),
    });
  },

  getLatestResult(signal?: AbortSignal) {
    return request<LatestAssessment | null>('/api/assessments/latest', {
      headers: getAuthHeaders(),
      signal,
    });
  },
};
