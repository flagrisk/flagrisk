export const RiskTypes: Record<string, string> = {
  Flood: 'FLOOD',
  FireOutbreak: 'FIRE_OUTBREAK',
  Kidnapping: 'KIDNAPPING',
  TrafficJam: 'TRAFFIC_JAM',
  Robbery: 'ROBBERY',
  Vandalism: 'VANDALISM',
  Earthquakes: 'EARTHQUAKES',
  Storms: 'STORMS',
  Protest: 'PROTEST',
  AnimalThreat: 'ANIMAL_THREAT',
  Terrorism: 'TERRORISM',
  ElectricalHazard: 'ELECTRICAL_HAZARD',
};

export const riskTypes = Object.values(RiskTypes) as RiskType[];

export type RiskType = keyof typeof RiskTypes;

export const RiskTypeLabels: Record<string, string> = {
  [RiskTypes.Flood]: 'Flood',
  [RiskTypes.FireOutbreak]: 'Fire Outbreak',
  [RiskTypes.Kidnapping]: 'Kidnapping',
  [RiskTypes.TrafficJam]: 'Traffic Jam',
  [RiskTypes.Robbery]: 'Robbery',
  [RiskTypes.Vandalism]: 'Vandalism',
  [RiskTypes.Earthquakes]: 'Earthquakes',
  [RiskTypes.Storms]: 'Storms',
  [RiskTypes.Protest]: 'Protest',
  [RiskTypes.AnimalThreat]: 'Animal Threat',
  [RiskTypes.Terrorism]: 'Terrorism',
  [RiskTypes.ElectricalHazard]: 'Electrical Hazard',
};

export const RiskTypeDescriptions: Record<string, string> = {
  [RiskTypes.Flood]: 'Report flooding incidents or water-related emergencies',
  [RiskTypes.FireOutbreak]: 'Report fire incidents or fire-related emergencies',
  [RiskTypes.Kidnapping]: 'Report kidnapping or abduction incidents',
  [RiskTypes.TrafficJam]: 'Report traffic congestion or road blockages',
  [RiskTypes.Robbery]: 'Report robbery or theft incidents',
  [RiskTypes.Vandalism]: 'Report property damage or vandalism',
  [RiskTypes.Earthquakes]: 'Report earthquake incidents or seismic activity',
  [RiskTypes.Storms]: 'Report severe weather conditions or storms',
  [RiskTypes.Protest]: 'Report protests or civil unrest',
  [RiskTypes.AnimalThreat]: 'Report dangerous animal encounters or wildlife threats',
  [RiskTypes.Terrorism]: 'Report suspected terrorist activities or threats',
  [RiskTypes.ElectricalHazard]: 'Report electrical hazards or power-related emergencies',
};

export const SeverityTypes: Record<string, string> = {
  High: 'HIGH',
  Medium: 'MEDIUM',
  Low: 'LOW',
};

export const severityTypes = Object.values(SeverityTypes) as SeverityType[];

export type SeverityType = keyof typeof SeverityTypes;

export const SeverityTypeLabels: Record<string, string> = {
  [SeverityTypes.High]: 'High',
  [SeverityTypes.Medium]: 'Medium',
  [SeverityTypes.Low]: 'Low',
};

export const SeverityTypeColors: Record<string, string> = {
  [SeverityTypes.High]: '#FF4A4A',
  [SeverityTypes.Medium]: '#FFA64A',
  [SeverityTypes.Low]: '#4AFF4A',
};

export const RiskState = {
  Pending: 'PENDING',
  Resolved: 'RESOLVED',
} as const;

export type RiskStateType = keyof typeof RiskState;
