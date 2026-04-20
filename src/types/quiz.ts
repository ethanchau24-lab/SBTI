export type Dimension = 
  | 'S1' | 'S2' | 'S3' 
  | 'E1' | 'E2' | 'E3' 
  | 'A1' | 'A2' | 'A3' 
  | 'Ac1' | 'Ac2' | 'Ac3' 
  | 'So1' | 'So2' | 'So3';

export interface Option {
  id: string;
  label: string;
  scores: Partial<Record<Dimension, number>>;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Personality {
  id: string;
  name: string;
  tagline: string;
  description: string;
  idealMatch: string;
  nemesis: string;
  radarScores: Record<Dimension, number>; // Base vector for distance calculation
}
