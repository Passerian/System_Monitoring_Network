import { useState, useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';

interface SystemMetrics {
  cpu: number;
  memory: number;
  network: number;
  disk: number;
  timestamp: string;
  memoryDetails?: {
    totalGB: string;
    usedGB: string;
    freeGB: string;
    availableGB: string;
    detectionMethod: string;
    usagePercent: string;
  };
  systemInfo?: {
    platform: string;
    arch: string;
    hostname: string;
    cores: number;
    docker: boolean;
  };
  prometheus?: {
    connected: boolean;
    metricsAvailable: boolean;
    endpoint?: string;
    error?: string;
  };
}

interface HistoryItem {
  cpu: number;
  memory: number;
  network: number;
  disk: number;
  timestamp: string;
}

interface SocketError {
  message: string;
  name?: string;
  description?: string;
}

export const useSystemMetrics = () => {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpu: 0,
    memory: 0,
    network: 0,
    disk: 0,
    timestamp: ''
  });

  const [connected, setConnected] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [prometheusStatus, setPrometheusStatus] = useState<{
    connected: boolean;
    status: string;
    targets?: number;
  }>({ connected: false, status: 'unknown' });
  
  const historyRef = useRef<HistoryItem[]>([]);

  // Check Prometheus status
  const checkPrometheusStatus = useCallback(async () => {
    try {
      const response = await fetch('http://localhost:3001/prometheus-status');
      const data = await response.json();
      setPrometheusStatus(data.prometheus);
    } catch (error) {
      setPrometheusStatus({
        connected: false,
        status: 'connection failed'
      });
    }
  }, []);

  const handleMetrics = useCallback((data: SystemMetrics) => {
    console.log('📊 Metrics received:', data);
    setMetrics(data);
    setLoading(false);
    
    const newHistoryItem: HistoryItem = {
      cpu: data.cpu,
      memory: data.memory,
      network: data.network,
      disk: data.disk,
      timestamp: new Date().toLocaleTimeString()
    };
    
    const newHistory = [...historyRef.current, newHistoryItem];
    if (newHistory.length > 20) {
      historyRef.current = newHistory.slice(-20);
    } else {
      historyRef.current = newHistory;
    }
  }, []);

  useEffect(() => {
    const backendUrl = 'http://localhost:3001';
    
    console.log('🔗 Connecting to backend:', backendUrl);
    
    const socket: Socket = io(backendUrl, {
      timeout: 10000,
      reconnectionAttempts: 5
    });
    
    const handleConnect = () => {
      console.log('✅ CONNECTED to backend server!');
      setConnected(true);
      setLoading(false);
      // Check Prometheus status when connected
      checkPrometheusStatus();
    };

    const handleDisconnect = (reason: string) => {
      console.log('❌ DISCONNECTED from backend:', reason);
      setConnected(false);
    };

    const handleConnectError = (error: Error | SocketError) => {
      console.log('❌ Connection error:', error.message);
      setConnected(false);
      setLoading(false);
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('metrics', handleMetrics);
    socket.on('connect_error', handleConnectError);

    // Check Prometheus status on initial load
    checkPrometheusStatus();

    const timeoutId = setTimeout(() => {
      if (!connected && loading) {
        console.log('⏰ Connection timeout reached');
        setLoading(false);
      }
    }, 10000);

    return () => {
      clearTimeout(timeoutId);
      socket.disconnect();
    };
  }, [connected, loading, handleMetrics, checkPrometheusStatus]);

  return {
    metrics,
    history: historyRef.current,
    connected,
    loading,
    prometheusStatus
  };
};