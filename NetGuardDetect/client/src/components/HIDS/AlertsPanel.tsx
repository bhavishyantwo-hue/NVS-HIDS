import { useState, useEffect } from "react";
import { AlertTriangle, Shield, Info, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useWebSocket } from "@/hooks/useWebSocket";

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: string;
}

export function AlertsPanel() {
  const { isConnected } = useWebSocket();
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'critical',
      title: 'Suspicious Network Activity',
      description: 'Multiple failed login attempts detected from IP 192.168.1.105',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString()
    },
    {
      id: '2',
      type: 'warning',
      title: 'High CPU Usage',
      description: 'CPU usage has exceeded 85% for more than 10 minutes',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      id: '3',
      type: 'info',
      title: 'System Update Available',
      description: 'Security patches are available for the operating system',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString()
    }
  ]);

  useEffect(() => {
    // Generate new alerts periodically for demo
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance to generate alert
        const alertTypes: Array<'critical' | 'warning' | 'info'> = ['critical', 'warning', 'info'];
        const alertTitles = {
          critical: ['Intrusion Detected', 'Malware Found', 'System Breach Attempt'],
          warning: ['Resource Usage High', 'Service Timeout', 'Network Anomaly'],
          info: ['Backup Completed', 'System Scan Finished', 'Update Available']
        };
        const alertDescriptions = {
          critical: ['Unauthorized access attempt blocked', 'Malicious file quarantined', 'Firewall rule triggered'],
          warning: ['Memory usage at 92%', 'Database connection timeout', 'Unusual traffic pattern detected'],
          info: ['Daily backup successful', 'Weekly security scan completed', 'System patches available']
        };

        const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
        const titles = alertTitles[type];
        const descriptions = alertDescriptions[type];

        const newAlert: Alert = {
          id: Date.now().toString(),
          type,
          title: titles[Math.floor(Math.random() * titles.length)],
          description: descriptions[Math.floor(Math.random() * descriptions.length)],
          timestamp: new Date().toISOString()
        };

        setAlerts(prev => [newAlert, ...prev.slice(0, 9)]); // Keep only latest 10 alerts
      }
    }, 8000); // Check every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'warning':
        return <Shield className="h-4 w-4 text-yellow-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'critical':
        return 'destructive';
      case 'warning':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-fade-in">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center text-lg">
            <AlertTriangle className="mr-2 h-5 w-5 text-destructive" />
            Security Alerts
          </CardTitle>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
            <span className="text-xs text-gray-500">{isConnected ? 'Live Monitoring' : 'Offline'}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {alerts.map((alert, index) => (
            <div 
              key={alert.id} 
              className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border-l-4 border-l-gray-300 dark:border-l-gray-600 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0 mt-0.5">
                {getIcon(alert.type)}
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {alert.title}
                  </h4>
                  <Badge variant={getBadgeVariant(alert.type)} className="ml-2 flex-shrink-0">
                    {alert.type}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                  {alert.description}
                </p>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="h-3 w-3 mr-1" />
                  {formatTime(alert.timestamp)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}