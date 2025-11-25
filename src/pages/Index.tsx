import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { CameraGrid } from '@/components/CameraGrid';
import { IncidentAlert } from '@/components/IncidentAlert';
import { AuthorityPanel } from '@/components/AuthorityPanel';
import { StatsCard } from '@/components/StatsCard';
import { LiveFeed } from '@/components/LiveFeed';
import { mockCameras, mockIncidents, mockAuthorities } from '@/lib/mockData';
import { Camera, Eye, AlertTriangle, Shield, Activity, Users, Clock, TrendingUp } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';

const Index = () => {
  const [selectedCamera, setSelectedCamera] = useState<string>('');
  const [incidents, setIncidents] = useState(mockIncidents);
  const [activeIncidents, setActiveIncidents] = useState(0);

  useEffect(() => {
    setActiveIncidents(incidents.filter(i => !i.resolved).length);
  }, [incidents]);

  const handleNotifyAuthorities = (incidentId: string) => {
    toast.success('Autoridades notificadas com sucesso!', {
      description: 'Polícia Militar e Segurança Privada foram alertadas.'
    });
  };

  const handleResolveIncident = (incidentId: string) => {
    setIncidents(prev => 
      prev.map(inc => 
        inc.id === incidentId ? { ...inc, resolved: true } : inc
      )
    );
    toast.success('Incidente marcado como resolvido');
  };

  const handleContactAuthority = (authorityId: string) => {
    const authority = mockAuthorities.find(a => a.id === authorityId);
    toast.info(`Contactando ${authority?.name}...`, {
      description: `Discando ${authority?.contact}`
    });
  };

  const stats = {
  totalCameras: 90,   // número que você quer mostrar
  onlineCameras: 82,  // número que você quer mostrar
  activeIncidents,
  resolvedToday: incidents.filter(i => i.resolved).length
};

  return (
    <div className="min-h-screen bg-gradient-dark">
      <Header unreadAlerts={activeIncidents} />
      
      <div className="container mx-auto px-4 py-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatsCard
            title="Câmeras Total"
            value={stats.totalCameras}
            icon={<Camera className="w-5 h-5" />}
            variant="default"
          />
          <StatsCard
            title="Câmeras Online"
            value={stats.onlineCameras}
            icon={<Eye className="w-5 h-5" />}
            variant="success"
            trend="neutral"
            trendValue={`${((stats.onlineCameras / stats.totalCameras) * 100).toFixed(0)}%`}
          />
          <StatsCard
            title="Incidentes Ativos"
            value={stats.activeIncidents}
            icon={<AlertTriangle className="w-5 h-5" />}
            variant={stats.activeIncidents > 0 ? 'danger' : 'default'}
            trend={stats.activeIncidents > 0 ? 'up' : 'neutral'}
            trendValue={stats.activeIncidents > 0 ? 'Atenção' : 'Normal'}
          />
          <StatsCard
            title="Resolvidos Hoje"
            value={stats.resolvedToday}
            icon={<Shield className="w-5 h-5" />}
            variant="success"
            trend="down"
            trendValue="15%"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            {/* Camera Grid */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary" />
                  Câmeras Ativas
                </h2>
                <Badge variant="secondary">
                  {stats.onlineCameras}/{stats.totalCameras} Online
                </Badge>
              </div>
              <CameraGrid 
                cameras={mockCameras} 
                selectedCamera={selectedCamera}
                onCameraSelect={setSelectedCamera}
              />
            </div>

            {/* Live Feed */}
            <div className="bg-card rounded-lg p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  Feed ao Vivo
                </h2>
                <div className="flex items-center gap-2">
                  <Circle className="w-2 h-2 fill-status-recording text-status-recording animate-pulse" />
                  <span className="text-xs text-muted-foreground">Monitoramento Ativo</span>
                </div>
              </div>
              <LiveFeed />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Incidents and Authorities Tabs */}
            <Tabs defaultValue="incidents" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="incidents" className="relative">
                  Incidentes
                  {activeIncidents > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="ml-2 h-5 px-1 text-xs"
                    >
                      {activeIncidents}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="authorities">Autoridades</TabsTrigger>
              </TabsList>
              
              <TabsContent value="incidents" className="mt-4">
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-3">
                    {incidents.length > 0 ? (
                      incidents.map((incident) => (
                        <IncidentAlert
                          key={incident.id}
                          incident={incident}
                          onNotifyAuthorities={() => handleNotifyAuthorities(incident.id)}
                          onResolve={() => handleResolveIncident(incident.id)}
                        />
                      ))
                    ) : (
                      <div className="text-center py-8">
                        <Shield className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                        <p className="text-muted-foreground">
                          Nenhum incidente detectado
                        </p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
              
              <TabsContent value="authorities" className="mt-4">
                <ScrollArea className="h-[600px] pr-4">
                  <AuthorityPanel 
                    authorities={mockAuthorities}
                    onContact={handleContactAuthority}
                  />
                </ScrollArea>
              </TabsContent>
            </Tabs>

            {/* System Status */}
            <div className="bg-card rounded-lg p-4 border border-border">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Status do Sistema
                </h3>
                <Badge variant="outline" className="text-xs">
                  <Circle className="w-2 h-2 fill-status-online text-status-online mr-1" />
                  Operacional
                </Badge>
              </div>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">IA Detecção</span>
                  <span className="text-status-online">Ativo</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Gravação</span>
                  <span className="text-status-recording">Contínua</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Última Análise</span>
                  <span className="text-foreground">Há 2 seg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uptime</span>
                  <span className="text-foreground">99.9%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Add missing Circle import at the top
function Circle({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

export default Index;