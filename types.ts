// Fix: Define and export all necessary types for the application.
// The original file had a circular dependency and was missing crucial type definitions.
export type Language = 'en-US' | 'hi-IN' | 'ta-IN' | 'te-IN' | 'ml-IN';

export interface MedicinalUse {
  partUsed: string;
  uses: string[];
}

export interface PlantInfo {
  plantName: string;
  scientificName: string;
  commonNames: string[];
  confidenceScore: number;
  description: string;
  medicinalUses: MedicinalUse[];
  preparationMethods: string[];
  culturalSignificance: string;
  warnings: string;
  family?: string;
  origin?: string;
  image?: string;
}
