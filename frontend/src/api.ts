import axios from 'axios';
import type { RoadmapData } from "./types";

// Use env variable or fallback
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface RoadmapRecord {
  id: string;
  goal: string;
  skill_level: string;
  time_availability: string;
  roadmap_data: RoadmapData;
  created_at: string;
}

export const roadmapAPI = {
  generate: async (goal: string, skillLevel: string, timeAvailability: string): Promise<RoadmapRecord> => {
    // Generate triggers the LLM logic, saves to DB, and returns the DB record
    const response = await api.post('/roadmaps/generate', {
      goal,
      skill_level: skillLevel,
      time_availability: timeAvailability
    });
    return response.data;
  },
  
  getHistory: async (): Promise<RoadmapRecord[]> => {
    // Fetches saved DB records
    const response = await api.get('/roadmaps/');
    return response.data;
  },

  getById: async (id: string): Promise<RoadmapRecord> => {
    const response = await api.get(`/roadmaps/${id}`);
    return response.data;
  }
};
