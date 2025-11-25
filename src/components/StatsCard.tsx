import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export function StatsCard({ 
  title, 
  value, 
  icon, 
  trend, 
  trendValue, 
  variant = 'default' 
}: StatsCardProps) {
  const variantStyles = {
    default: 'border-border',
    success: 'border-status-online/30 bg-status-online/5',
    warning: 'border-alert-warning/30 bg-alert-warning/5',
    danger: 'border-alert-critical/30 bg-alert-critical/5'
  };

  const trendColors = {
    up: 'text-alert-critical',
    down: 'text-status-online',
    neutral: 'text-muted-foreground'
  };

  return (
    <div className={cn(
      "glass-effect p-4 rounded-lg border transition-all duration-300 hover:shadow-md",
      variantStyles[variant]
    )}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{title}</span>
        <div className="text-primary/70">{icon}</div>
      </div>
      
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold text-foreground">{value}</div>
        {trend && trendValue && (
          <div className={cn("text-xs font-medium", trendColors[trend])}>
            {trend === 'up' && '↑'}
            {trend === 'down' && '↓'}
            {trend === 'neutral' && '→'}
            {' '}{trendValue}
          </div>
        )}
      </div>
    </div>
  );
}