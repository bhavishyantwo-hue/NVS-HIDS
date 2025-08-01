import { useState, useEffect } from 'react';

interface SystemData {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  timestamp?: string;
}

export function useWebSocket() {
  const [systemData, setSystemData] = useState<SystemData>({
    cpu: 45,
    memory: 32,
    disk: 67,
    network: 234
  });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    const fetchSystemData = async () => {
      try {
        const response = await fetch('/api/system-status');
        const data = await response.json();
        setSystemData(data);
        setIsConnected(true);
      } catch (error) {
        console.error('Failed to fetch system status:', error);
        setIsConnected(false);
      }
    };

    // Initial fetch
    fetchSystemData();
    
    // Set up periodic updates every 3 seconds
    interval = setInterval(fetchSystemData, 3000);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  return {
    systemData,
    isConnected
  };
}