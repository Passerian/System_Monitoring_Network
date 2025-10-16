import { Card } from '@/components/ui/card';
import { Server, HardDrive, Wifi } from 'lucide-react';

interface SystemInfoProps {
  platform: string;
  hostname: string;
  uptime: number;
  arch: string;
  cores: number;
}

export const SystemInfo = ({ platform, hostname, uptime, arch, cores }: SystemInfoProps) => {
  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  const infoItems = [
    { label: 'Platform', value: platform, icon: Server },
    { label: 'Hostname', value: hostname, icon: Wifi },
    { label: 'Architecture', value: arch, icon: HardDrive },
    { label: 'CPU Cores', value: cores.toString(), icon: Server },
    { label: 'Uptime', value: formatUptime(uptime), icon: Server },
  ];

  return (
    <Card className="border-border bg-card/50 backdrop-blur-xl p-6 animate-slide-up">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
      
      <div className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg bg-primary/10">
            <Server className="h-5 w-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">System Information</h3>
        </div>

        <div className="space-y-4">
          {infoItems.map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
              <div className="flex items-center gap-2">
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{item.label}</span>
              </div>
              <span className="text-sm font-medium text-foreground">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
