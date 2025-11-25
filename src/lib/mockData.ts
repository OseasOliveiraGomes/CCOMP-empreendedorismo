import { Camera, Incident, Authority, IncidentType, IncidentSeverity } from '@/types/monitoring';

export const mockCameras: Camera[] = [
  {
    id: 'cam-001',
    name: 'Câmera Shopping',
    location: 'Av. Antônio Angelim',
    status: 'online',
    isRecording: true,
    lastActivity: new Date()
  },
  {
    id: 'cam-002',
    name: 'Câmera Roda do prefeito',
    location: 'Roda do Prefeito',
    status: 'recording',
    isRecording: true,
    lastActivity: new Date()
  },
  {
    id: 'cam-003',
    name: 'Câmera Agamenon',
    location: 'R. Agamenon Magalhães',
    status: 'alert',
    isRecording: true,
    lastActivity: new Date()
  },
  {
    id: 'cam-004',
    name: 'Câmera Otavio Leitinho',
    location: 'R. Otávio Leitinho',
    status: 'online',
    isRecording: true,
    lastActivity: new Date()
  },
  {
    id: 'cam-005',
    name: 'Câmera Getúlio vargas',
    location: 'R. Getúlio Vargas',
    status: 'online',
    isRecording: true,
    lastActivity: new Date()
  },
  {
    id: 'cam-006',
    name: 'Câmera Major Rufino',
    location: 'Av. Major Antônio Rufino',
    status: 'offline',
    isRecording: false,
    lastActivity: new Date(Date.now() - 3600000)
  },
  {
    id: 'cam-007',
    name: 'Câmera BR 232',
    location: 'BR 232',
    status: 'online',
    isRecording: true,
    lastActivity: new Date()
  },
  {
    id: 'cam-008',
    name: 'Câmera BR 316',
    location: 'BR 316',
    status: 'recording',
    isRecording: true,
    lastActivity: new Date()
  }
];

const incidentDescriptions: Record<IncidentType, string[]> = {
  fight: [
    'Altercação física detectada entre múltiplos indivíduos',
    'Confronto físico identificado na área monitorada',
    'Briga em progresso - ação imediata necessária'
  ],
  vandalism: [
    'Ato de vandalismo em progresso',
    'Dano intencional à propriedade detectado',
    'Destruição de equipamento público identificada'
  ],
  suspicious: [
    'Comportamento suspeito identificado',
    'Indivíduo em atitude suspeita detectado',
    'Atividade anormal detectada na área'
  ],
  crowding: [
    'Aglomeração excessiva detectada',
    'Superlotação identificada na área',
    'Multidão acima do limite seguro'
  ],
  weapon: [
    'Possível arma detectada',
    'Objeto suspeito identificado - possível arma',
    'Alerta de segurança - arma potencial'
  ],
  fire: [
    'Foco de incêndio detectado',
    'Fumaça excessiva identificada',
    'Alerta de incêndio - resposta urgente'
  ],
  accident: [
    'Acidente detectado - assistência necessária',
    'Pessoa caída - possível emergência médica',
    'Colisão de veículos identificada'
  ]
};

function generateRandomIncident(index: number): Incident {
  const types: IncidentType[] = ['fight', 'vandalism', 'suspicious', 'crowding', 'weapon', 'fire', 'accident'];
  const type = types[Math.floor(Math.random() * types.length)];
  
  const severityMap: Record<IncidentType, IncidentSeverity> = {
    fight: 'critical',
    weapon: 'critical',
    fire: 'critical',
    accident: 'warning',
    vandalism: 'warning',
    crowding: 'info',
    suspicious: 'info'
  };

  const camera = mockCameras[Math.floor(Math.random() * mockCameras.length)];
  const descriptions = incidentDescriptions[type];
  
  return {
    id: `inc-${String(index).padStart(3, '0')}`,
    type,
    severity: severityMap[type],
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
    cameraId: camera.id,
    cameraName: camera.name,
    location: camera.location,
    timestamp: new Date(Date.now() - Math.random() * 86400000), // Random time in last 24h
    resolved: Math.random() > 0.7,
    confidence: 75 + Math.random() * 25 // 75-100% confidence
  };
}

export const mockIncidents: Incident[] = Array.from({ length: 15 }, (_, i) => generateRandomIncident(i + 1))
  .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

// Set the most recent incident as unresolved and critical
if (mockIncidents.length > 0) {
  mockIncidents[0] = {
    ...mockIncidents[0],
    type: 'fight',
    severity: 'critical',
    description: 'Briga em progresso - múltiplos indivíduos envolvidos',
    timestamp: new Date(),
    resolved: false,
    confidence: 94.5
  };
}

export const mockAuthorities: Authority[] = [
  {
    id: 'auth-001',
    name: 'Polícia Militar - 1º Batalhão',
    type: 'police',
    contact: '190',
    responseTime: 5,
    available: true
  },
  {
    id: 'auth-002',
    name: 'Corpo de Bombeiros',
    type: 'fire',
    contact: '193',
    responseTime: 7,
    available: true
  },
  {
    id: 'auth-003',
    name: 'SAMU - Emergência Médica',
    type: 'medical',
    contact: '192',
    responseTime: 8,
    available: true
  },
  {
    id: 'auth-004',
    name: 'Segurança Privada - Plantão',
    type: 'security',
    contact: 'Interno: 2000',
    responseTime: 2,
    available: true
  },
  {
    id: 'auth-005',
    name: 'Guarda Municipal',
    type: 'police',
    contact: '153',
    responseTime: 10,
    available: false
  }
];