import { Authority } from '@/types/monitoring';
import { Phone, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

interface AuthorityPanelProps {
  authorities: Authority[];
  onContact: (authorityId: string) => void;
}

export function AuthorityPanel({ authorities, onContact }: AuthorityPanelProps) {
  const typeIcons = {
    police: '👮',
    fire: '🚒',
    medical: '🏥',
    security: '🛡️'
  };

  const typeColors = {
    police: 'bg-blue-500/10 border-blue-500/30',
    fire: 'bg-orange-500/10 border-orange-500/30',
    medical: 'bg-red-500/10 border-red-500/30',
    security: 'bg-purple-500/10 border-purple-500/30'
  };

  return (
    <div className="space-y-3">
      {authorities.map((authority) => (
        <div
          key={authority.id}
          className={cn(
            "p-4 rounded-lg border transition-all duration-300 hover:shadow-md",
            typeColors[authority.type],
            !authority.available && "opacity-50"
          )}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xl">{typeIcons[authority.type]}</span>
              <div>
                <h4 className="font-semibold text-foreground">
                  {authority.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {authority.contact}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {authority.available ? (
                <>
                  <CheckCircle className="w-4 h-4 text-status-online" />
                  <span className="text-xs text-status-online">Disponível</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-status-offline" />
                  <span className="text-xs text-status-offline">Indisponível</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>Tempo de resposta: {authority.responseTime} min</span>
            </div>
            
            <Button
              size="sm"
              variant="outline"
              onClick={() => onContact(authority.id)}
              disabled={!authority.available}
              className="h-7"
            >
              <Phone className="w-3 h-3 mr-1" />
              Contatar
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}