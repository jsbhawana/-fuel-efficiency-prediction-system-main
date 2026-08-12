/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppView =
  | 'app'
  | 'prediction'
  | 'model-training'
  | 'model-comparison'
  | 'dataset-dashboard'
  | 'obd2-dashboard';

export type ThemeMode = 'dark' | 'light';

export interface OBD2Parameters {
  maf: number;         // Mass Air Flow (g/s)
  speed: number;       // Vehicle Speed (km/h)
  rpm: number;         // Engine RPM
  load: number;        // Engine Load (%)
  throttle: number;    // Throttle position (%)
  fuelLevel: number;   // Fuel Level (%)
}

export interface TripStats {
  instantEfficiencyL100k: number;
  instantEfficiencyMPG: number;
  tripAverageL100k: number;
  tripDistanceKm: number;
  tripFuelBurnedL: number;
  ecoScore: number;
  idleTimeSeconds: number;
  aggressiveEvents: number;
  instantFuelConsumptionLh: number;
}

export interface OdometerPredictionInput {
  price: number;
  year: number;
  condition: 'new' | 'like new' | 'excellent' | 'good' | 'fair' | 'salvage';
  cylinders: number;
  fuel: 'gas' | 'diesel' | 'hybrid' | 'electric' | 'other';
  transmission: 'automatic' | 'manual' | 'other';
  drive: '4wd' | 'fwd' | 'rwd';
  type: 'SUV' | 'sedan' | 'pickup' | 'truck' | 'coupe' | 'hatchback' | 'other';
}

export interface MPGPredictionInput {
  cylinders: number;
  engineDisplacement: number;
  fuelType: string;
  transmission: string;
  drive: string;
  year: number;
}

export interface EPAVehicleData {
  year: number;
  make: string;
  model: string;
  cylinders: number;
  engineDisplacement: number;
  combinedMpg: number;
  cityMpg: number;
  highwayMpg: number;
  fuelType: string;
  transmission: string;
  drive: string;
  vehicleClass: string;
}

export interface ModelMetric {
  name: string;
  rmse: number;
  r2: number;
  mae: number;
  trainTime: string;
  badge?: string;
  description: string;
}
