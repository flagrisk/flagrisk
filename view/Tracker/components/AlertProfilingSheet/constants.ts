export const RiskTypes: Record<string, string> = {
  Theft: 'THEFT',
  Assault: 'ASSAULT',
  Suspicious: 'SUSPICIOUS',
  Vandalism: 'VANDALISM',
  Harassment: 'HARASSMENT',
};

export const riskTypes = Object.values(RiskTypes) as RiskType[];

export type RiskType = keyof typeof RiskTypes;

export const RiskTypeLabels: Record<string, string> = {
  [RiskTypes.Theft]: 'Theft',
  [RiskTypes.Assault]: 'Assault',
  [RiskTypes.Suspicious]: 'Suspicious Activity',
  [RiskTypes.Vandalism]: 'Vandalism',
  [RiskTypes.Harassment]: 'Harassment',
};

export const RiskTypeDescriptions: Record<string, string> = {
  [RiskTypes.Theft]: 'Report theft or robbery incidents',
  [RiskTypes.Assault]: 'Report physical assault or violence',
  [RiskTypes.Suspicious]: 'Report suspicious behavior',
  [RiskTypes.Vandalism]: 'Report property damage or vandalism',
  [RiskTypes.Harassment]: 'Report harassment or threatening behavior',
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
