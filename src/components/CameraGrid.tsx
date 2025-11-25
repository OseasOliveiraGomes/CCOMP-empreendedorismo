import { Camera } from '@/types/monitoring';
import { AlertCircle, Circle, Wifi, WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CameraGridProps {
  cameras: Camera[];
  selectedCamera?: string;
  onCameraSelect: (cameraId: string) => void;
}

export function CameraGrid({ cameras, selectedCamera, onCameraSelect }: CameraGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {cameras.map((camera) => (
        <div
          key={camera.id}
          onClick={() => onCameraSelect(camera.id)}
          className={cn(
            "relative aspect-video bg-gradient-dark rounded-lg overflow-hidden cursor-pointer transition-all duration-300",
            "border-2 hover:scale-105",
            selectedCamera === camera.id 
              ? "border-primary shadow-glow" 
              : "border-border hover:border-primary/50",
            camera.status === 'alert' && "animate-pulse-alert border-alert-critical"
          )}
        >
          {/* Camera Feed Placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary opacity-50" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-muted-foreground/30 text-6xl">📹</div>
          </div>
          
          {/* Camera Info Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-3">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-foreground truncate">
                  {camera.name}
                </h4>
                <p className="text-xs text-muted-foreground truncate">
                  {camera.location}
                </p>
              </div>
            </div>
          </div>
          
          {/* Status Indicator */}
          <div className="absolute top-2 right-2">
            <CameraStatusIndicator status={camera.status} />
          </div>
          
          {/* Recording Indicator */}
          {camera.isRecording && (
            <div className="absolute top-2 left-2 flex items-center gap-1">
              <Circle className="w-2 h-2 fill-alert-critical text-alert-critical animate-pulse" />
              <span className="text-xs text-alert-critical font-medium">REC</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function CameraStatusIndicator({ status }: { status: Camera['status'] }) {
  switch (status) {
    case 'online':
      return <Wifi className="w-4 h-4 text-status-online" />;
    case 'offline':
      return <WifiOff className="w-4 h-4 text-status-offline" />;
    case 'recording':
      return <Circle className="w-4 h-4 fill-status-recording text-status-recording animate-pulse" />;
    case 'alert':
      return <AlertCircle className="w-4 h-4 text-alert-critical animate-pulse" />;
    default:
      return null;
  }
}