import { useEffect, useState } from 'react';
import { Activity, AlertCircle, Shield, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeedItem {
  id: string;
  type: 'detection' | 'alert' | 'system' | 'response';
  message: string;
  timestamp: Date;
  severity: 'info' | 'warning' | 'critical';
}

export function LiveFeed() {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);

  useEffect(() => {
    // Initial feed items
    const initialItems: FeedItem[] = [
      {
        id: '1',
        type: 'system',
        message: 'Sistema de monitoramento iniciado',
        timestamp: new Date(Date.now() - 3600000),
        severity: 'info'
      },
      {
        id: '2',
        type: 'detection',
        message: 'Movimento detectado - Câmera Principal',
        timestamp: new Date(Date.now() - 1800000),
        severity: 'info'
      },
      {
        id: '3',
        type: 'alert',
        message: 'Comportamento suspeito identificado - Estacionamento A',
        timestamp: new Date(Date.now() - 900000),
        severity: 'warning'
      },
      {
        id: '4',
        type: 'response',
        message: 'Segurança privada notificada e a caminho',
        timestamp: new Date(Date.now() - 600000),
        severity: 'info'
      },
      {
        id: '5',
        type: 'alert',
        message: 'ALERTA: Briga detectada - Corredor Norte',
        timestamp: new Date(Date.now() - 60000),
        severity: 'critical'
      }
    ];
    setFeedItems(initialItems);

    // Simulate real-time updates
    const interval = setInterval(() => {
      const messages = [
        { type: 'detection' as const, message: 'Análise de IA em progresso...', severity: 'info' as const },
        { type: 'system' as const, message: 'Backup automático realizado', severity: 'info' as const },
        { type: 'detection' as const, message: 'Padrão de movimento analisado', severity: 'info' as const },
        { type: 'alert' as const, message: 'Aglomeração detectada - Praça Central', severity: 'warning' as const },
        { type: 'response' as const, message: 'Autoridades confirmaram recebimento', severity: 'info' as const }
      ];

      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      const newItem: FeedItem = {
        id: Date.now().toString(),
        ...randomMessage,
        timestamp: new Date()
      };

      setFeedItems(prev => [newItem, ...prev].slice(0, 20));
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: FeedItem['type']) => {
    switch (type) {
      case 'detection':
        return <Activity className="w-3 h-3" />;
      case 'alert':
        return <AlertCircle className="w-3 h-3" />;
      case 'response':
        return <Shield className="w-3 h-3" />;
      case 'system':
        return <Users className="w-3 h-3" />;
    }
  };

  const getSeverityColor = (severity: FeedItem['severity']) => {
    switch (severity) {
      case 'critical':
        return 'text-alert-critical border-l-alert-critical';
      case 'warning':
        return 'text-alert-warning border-l-alert-warning';
      case 'info':
        return 'text-alert-info border-l-alert-info';
    }
  };

  return (
    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
      {feedItems.map((item) => (
        <div
          key={item.id}
          className={cn(
            "p-3 rounded-lg glass-effect border-l-4 transition-all duration-300",
            getSeverityColor(item.severity),
            item.severity === 'critical' && 'animate-pulse-alert'
          )}
        >
          <div className="flex items-start gap-2">
            <div className="mt-1">{getIcon(item.type)}</div>
            <div className="flex-1">
              <p className="text-sm text-foreground">{item.message}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {item.timestamp.toLocaleTimeString('pt-BR')}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}