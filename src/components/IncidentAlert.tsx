import { Incident } from '@/types/monitoring';
import { AlertTriangle, Shield, Clock, MapPin, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface IncidentAlertProps {
  incident: Incident;
  onNotifyAuthorities: () => void;
  onResolve: () => void;
}

export function IncidentAlert({ incident, onNotifyAuthorities, onResolve }: IncidentAlertProps) {
  const severityColors = {
    critical: 'bg-alert-critical/10 border-alert-critical text-alert-critical',
    warning: 'bg-alert-warning/10 border-alert-warning text-alert-warning',
    info: 'bg-alert-info/10 border-alert-info text-alert-info',
    normal: 'bg-alert-normal/10 border-alert-normal text-alert-normal'
  };

  const typeIcons = {
    fight: '👊',
    vandalism: '🔨',
    suspicious: '👁️',
    crowding: '👥',
    weapon: '🔫',
    fire: '🔥',
    accident: '🚑'
  };

  return (
    <div
      className={cn(
        "p-4 rounded-lg border-2 transition-all duration-300",
        severityColors[incident.severity],
        !incident.resolved && incident.severity === 'critical' && "alert-glow-critical animate-pulse-alert"
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{typeIcons[incident.type]}</span>
          <div>
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              {incident.type.charAt(0).toUpperCase() + incident.type.slice(1)}
              {!incident.resolved && (
                <Badge 
                  variant="destructive" 
                  className="animate-pulse text-xs"
                >
                  AO VIVO
                </Badge>
              )}
            </h3>
            <p className="text-sm text-muted-foreground">
              ID: {incident.id}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4" />
          <span className="text-sm font-medium">{incident.confidence.toFixed(1)}%</span>
        </div>
      </div>

      <p className="text-sm mb-3 text-foreground/90">{incident.description}</p>

      <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
        <div className="flex items-center gap-1 text-muted-foreground">
          <MapPin className="w-3 h-3" />
          <span>{incident.location}</span>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Clock className="w-3 h-3" />
          <span>{new Date(incident.timestamp).toLocaleTimeString('pt-BR')}</span>
        </div>
      </div>

      {!incident.resolved && (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={incident.severity === 'critical' ? 'destructive' : 'default'}
            onClick={onNotifyAuthorities}
            className="flex-1"
          >
            <Shield className="w-4 h-4 mr-1" />
            Notificar Autoridades
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={onResolve}
            className="flex-1"
          >
            Resolver
          </Button>
        </div>
      )}

      {incident.resolved && (
        <Badge variant="secondary" className="w-full justify-center">
          ✓ Resolvido
        </Badge>
      )}
    </div>
  );
}