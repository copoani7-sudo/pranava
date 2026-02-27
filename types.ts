
export type ProjectType = 'All' | 'Commercial' | 'Narrative' | 'Social' | 'Music Video';

export interface Project {
  id: string;
  title: string;
  category: ProjectType;
  thumbnail: string;
  videoUrl: string;
  description: string;
  aspectRatio?: '16:9' | '9:16';
}

export interface IdeaGeneratorResponse {
  concept: string;
  visualHook: string;
  pacingStyle: string;
  colorGrade: string;
  soundDesign: string;
}
