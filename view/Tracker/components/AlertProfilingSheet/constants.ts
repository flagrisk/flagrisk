import { RiskOption, SeverityOption } from './types';

export const riskOptions: RiskOption[] = [
  { id: 'theft', label: 'Theft', description: 'Report theft or robbery incidents' },
  { id: 'assault', label: 'Assault', description: 'Report physical assault or violence' },
  { id: 'suspicious', label: 'Suspicious Activity', description: 'Report suspicious behavior' },
  { id: 'vandalism', label: 'Vandalism', description: 'Report property damage or vandalism' },
  {
    id: 'harassment',
    label: 'Harassment',
    description: 'Report harassment or threatening behavior',
  },
];

export const severityOptions: SeverityOption[] = [
  { id: 'high', label: 'High', color: '#FF4A4A' },
  { id: 'medium', label: 'Medium', color: '#FFA64A' },
  { id: 'low', label: 'Low', color: '#4AFF4A' },
];
