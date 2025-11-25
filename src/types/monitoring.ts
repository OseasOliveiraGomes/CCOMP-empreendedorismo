export type IncidentSeverity = 'critical' | 'warning' | 'info' | 'normal';
export type IncidentType = 'fight' | 'vandalism' | 'suspicious' | 'crowding' | 'weapon' | 'fire' | 'accident';
export type CameraStatus = 'online' | 'offline' | 'recording' | 'alert';

export interface Camera {
  id: string;
  name: string;
  location: string;
  status: CameraStatus;
  lastActivity?: Date;
  isRecording: boolean;
  thumbnailUrl?: string;
}

export interface Incident {
  id: string;
  type: IncidentType;
  severity: IncidentSeverity;
  description: string;
  cameraId: string;
  cameraName: string;
  location: string;
  timestamp: Date;
  resolved: boolean;
  assignedTo?: string;
  imageUrl?: string;
  confidence: number;
}

export interface Authority {
  id: string;
  name: string;
  type: 'police' | 'fire' | 'medical' | 'security';
  contact: string;
  responseTime: number; // in minutes
  available: boolean;
}

export interface Alert {
  id: string;
  incidentId: string;
  authorityId: string;
  sentAt: Date;
  acknowledgedAt?: Date;
  status: 'pending' | 'acknowledged' | 'responding' | 'resolved';
}