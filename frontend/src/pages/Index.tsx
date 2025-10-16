import { useSystemMetrics } from '../../src/hooks/useSystemMetrics';
import { MetricCard } from '@/components/MetricCard';
import { GaugeChart } from '@/components/GaugeChart';
import { ProcessTable } from '@/components/ProcessTable';
import { SystemInfo } from '@/components/SystemInfo';
import { RealtimeChart } from '@/components/RealtimeChart';
import { Activity, Cpu, HardDrive, Wifi, Database, AlertCircle, Server } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const Index = () => {
  const { metrics, history, connected, loading, prometheusStatus } = useSystemMetrics();

  // Formatting functions
  const formatBytes = (bytes: number) => {
    const gb = bytes / (1024 * 1024 * 1024);
    return gb.toFixed(2);
  };

  // Create trend data from history
  const cpuTrend = history.slice(-20).map(h => h.cpu);
  const memoryTrend = history.slice(-20).map(h => h.memory);
  const networkTrend = history.slice(-20).map(h => h.network);
  const diskTrend = history.slice(-20).map(h => h.disk);

  // Create history data for charts
  const cpuHistory = history.map((h, index) => ({
    timestamp: Date.now() - (history.length - index) * 2000,
    value: h.cpu,
  }));

  const memoryHistory = history.map((h, index) => ({
    timestamp: Date.now() - (history.length - index) * 2000,
    value: h.memory,
  }));

  const networkHistory = history.map((h, index) => ({
    timestamp: Date.now() - (history.length - index) * 2000,
    value: h.network,
  }));

  const diskHistory = history.map((h, index) => ({
    timestamp: Date.now() - (history.length - index) * 2000,
    value: h.disk,
  }));

  // Get current metrics with safe defaults
  const currentCpu = metrics.cpu || 0;
  const currentMemory = metrics.memory || 0;
  const currentNetwork = metrics.network || 0;
  const currentDisk = metrics.disk || 0;

  // Use real memory data if available, otherwise fallback
  const memoryDetails = metrics.memoryDetails || {
    totalGB: '16.0',
    usedGB: '0.0',
    freeGB: '16.0'
  };

  // System info
  const systemInfo = {
    platform: metrics.systemInfo?.platform || navigator.platform,
    hostname: metrics.systemInfo?.hostname || 'localhost',
    uptime: 0,
    arch: metrics.systemInfo?.arch || (navigator.userAgent.includes('Win') ? 'x64' : 'x64'),
    cores: metrics.systemInfo?.cores || navigator.hardwareConcurrency || 4
  };

  // Sample processes
  const processes = [
    { pid: 1, name: 'System', cpu: 2.5, memory: 15.2, command: 'system' },
    { pid: 2, name: 'Windows Explorer', cpu: 1.2, memory: 8.7, command: 'explorer' },
  ];

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            System Monitor
          </h1>
          <p className="text-muted-foreground">Real-time system performance metrics with Prometheus</p>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Prometheus Status */}
          <div className="flex items-center gap-2">
            <Server className={`h-4 w-4 ${prometheusStatus.connected ? 'text-green-500' : 'text-red-500'}`} />
            <span className="text-sm text-muted-foreground">
              Prometheus: {prometheusStatus.connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          
          {/* Backend Status */}
          <div className="flex items-center gap-2">
            <div className={`h-3 w-3 rounded-full ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-sm text-muted-foreground">
              Backend: {connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>

      {/* Connection Status Alerts */}
      {!connected && (
        <Alert className="border-yellow-500/50 bg-yellow-500/10">
          <AlertCircle className="h-4 w-4 text-yellow-500" />
          <AlertDescription>
            <strong>Backend not connected!</strong> Make sure the backend server is running on port 3001.
          </AlertDescription>
        </Alert>
      )}

      {!prometheusStatus.connected && connected && (
        <Alert className="border-orange-500/50 bg-orange-500/10">
          <AlertCircle className="h-4 w-4 text-orange-500" />
          <AlertDescription>
            <strong>Prometheus not connected.</strong> Historical data and advanced metrics unavailable.
          </AlertDescription>
        </Alert>
      )}

      {prometheusStatus.connected && (
        <Alert className="border-green-500/50 bg-green-500/10">
          <AlertCircle className="h-4 w-4 text-green-500" />
          <AlertDescription>
            <strong>Prometheus connected!</strong> Historical data and advanced metrics available. 
            Access at: <a href="http://localhost:9090" className="underline">http://localhost:9090</a>
          </AlertDescription>
        </Alert>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="CPU Usage"
          value={currentCpu.toFixed(1)}
          unit="%"
          icon={Cpu}
          trend={cpuTrend}
          status={currentCpu > 80 ? 'error' : currentCpu > 60 ? 'warning' : 'success'}
          subtitle={`${systemInfo.cores} cores`}
        />
        <MetricCard
          title="Memory Usage"
          value={currentMemory.toFixed(1)}
          unit="%"
          icon={Database}
          trend={memoryTrend}
          status={currentMemory > 80 ? 'error' : currentMemory > 60 ? 'warning' : 'success'}
          subtitle={`${memoryDetails.usedGB} GB of ${memoryDetails.totalGB} GB`}
        />
        <MetricCard
          title="Network Usage"
          value={currentNetwork.toFixed(1)}
          unit="%"
          icon={Wifi}
          trend={networkTrend}
          status={currentNetwork > 80 ? 'error' : currentNetwork > 60 ? 'warning' : 'success'}
          subtitle="Bandwidth utilization"
        />
        <MetricCard
          title="Disk Usage"
          value={currentDisk.toFixed(1)}
          unit="%"
          icon={HardDrive}
          trend={diskTrend}
          status={currentDisk > 80 ? 'error' : currentDisk > 60 ? 'warning' : 'success'}
          subtitle="Storage utilization"
        />
      </div>

      {/* Gauge Charts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GaugeChart
          title="CPU Utilization"
          value={currentCpu}
          max={100}
          unit="%"
          icon={Cpu}
        />
        <GaugeChart
          title="Memory Usage"
          value={currentMemory}
          max={100}
          unit="%"
          icon={Database}
        />
        <GaugeChart
          title="Network Usage"
          value={currentNetwork}
          max={100}
          unit="%"
          icon={Wifi}
        />
        <GaugeChart
          title="Disk Usage"
          value={currentDisk}
          max={100}
          unit="%"
          icon={HardDrive}
        />
      </div>

      {/* Real-time Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RealtimeChart
          title="CPU Usage Over Time"
          data={cpuHistory}
          icon={Cpu}
          color="hsl(var(--chart-1))"
          unit="%"
        />
        <RealtimeChart
          title="Memory Usage Over Time"
          data={memoryHistory}
          icon={Database}
          color="hsl(var(--chart-2))"
          unit="%"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RealtimeChart
          title="Network Usage Over Time"
          data={networkHistory}
          icon={Wifi}
          color="hsl(var(--chart-3))"
          unit="%"
        />
        <RealtimeChart
          title="Disk Usage Over Time"
          data={diskHistory}
          icon={HardDrive}
          color="hsl(var(--chart-4))"
          unit="%"
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProcessTable processes={processes} />
        </div>
        <SystemInfo
          platform={systemInfo.platform}
          hostname={systemInfo.hostname}
          uptime={systemInfo.uptime}
          arch={systemInfo.arch}
          cores={systemInfo.cores}
          prometheusStatus={prometheusStatus}
        />
      </div>
    </div>
  );
};

export default Index;