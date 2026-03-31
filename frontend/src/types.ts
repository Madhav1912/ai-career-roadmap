export interface RoadmapItem {
  name: string;
  description: string;
}

export interface RoadmapResource {
  name: string;
  type: string; // Course, Book, Video, Platform, etc.
  link: string;
}

export interface RoadmapProject {
  title: string;
  description: string;
  difficulty: string;
}

export interface RoadmapData {
  goal: string;
  skills: RoadmapItem[];
  timeline: RoadmapItem[];
  resources: RoadmapResource[];
  projects: RoadmapProject[];
  tools: string[];
}
