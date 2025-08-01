import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { History, Calendar, Clock, Target, Shield, AlertTriangle } from "lucide-react";

interface ScanHistoryItem {
  id: string;
  targetIp: string;
  scanType: string;
  timestamp: string;
  duration: number;
  vulnerabilitiesFound: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  status: 'completed' | 'failed' | 'running';
}

interface ScanHistoryProps {
  onSelectScan: (scan: ScanHistoryItem) => void;
}

export function ScanHistory({ onSelectScan }: ScanHistoryProps) {
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([
    {
      id: '1',
      targetIp: '192.168.1.0/24',
      scanType: 'comprehensive',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
      duration: 180,
      vulnerabilitiesFound: 12,
      riskLevel: 'high',
      status: 'completed'
    },
    {
      id: '2',
      targetIp: '10.0.0.15',
      scanType: 'port',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
      duration: 45,
      vulnerabilitiesFound: 3,
      riskLevel: 'medium',
      status: 'completed'
    },
    {
      id: '3',
      targetIp: '172.16.0.100',
      scanType: 'service',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
      duration: 67,
      vulnerabilitiesFound: 0,
      riskLevel: 'low',
      status: 'completed'
    },
    {
      id: '4',
      targetIp: '192.168.10.50',
      scanType: 'os',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
      duration: 89,
      vulnerabilitiesFound: 7,
      riskLevel: 'high',
      status: 'completed'
    }
  ]);

  useEffect(() => {
    // Simulate occasional new scan completions
    const interval = setInterval(() => {
      if (Math.random() > 0.85) { // 15% chance to add new scan
        const scanTypes = ['ping', 'port', 'service', 'os', 'comprehensive'];
        const ipRanges = ['192.168.1.', '10.0.0.', '172.16.0.', '192.168.10.'];
        const riskLevels: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical'];
        
        const newScan: ScanHistoryItem = {
          id: Date.now().toString(),
          targetIp: ipRanges[Math.floor(Math.random() * ipRanges.length)] + Math.floor(Math.random() * 255),
          scanType: scanTypes[Math.floor(Math.random() * scanTypes.length)],
          timestamp: new Date().toISOString(),
          duration: Math.floor(Math.random() * 120) + 30,
          vulnerabilitiesFound: Math.floor(Math.random() * 15),
          riskLevel: riskLevels[Math.floor(Math.random() * riskLevels.length)],
          status: 'completed'
        };

        setScanHistory(prev => [newScan, ...prev.slice(0, 19)]); // Keep latest 20 scans
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just completed';
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default:
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="h-3 w-3" />;
      case 'medium':
        return <Shield className="h-3 w-3" />;
      default:
        return <Shield className="h-3 w-3" />;
    }
  };

  return (
    <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <History className="mr-2 h-5 w-5 text-primary" />
          Scan History
          <Badge variant="outline" className="ml-2">
            {scanHistory.length} scans
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {scanHistory.map((scan, index) => (
            <div 
              key={scan.id}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors animate-slide-up cursor-pointer"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => onSelectScan(scan)}
            >
              <div className="flex-grow">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4 text-primary" />
                    <span className="font-medium text-sm">{scan.targetIp}</span>
                    <Badge variant="outline" className="text-xs">
                      {scan.scanType}
                    </Badge>
                  </div>
                  <Badge className={`text-xs flex items-center space-x-1 ${getRiskColor(scan.riskLevel)}`}>
                    {getRiskIcon(scan.riskLevel)}
                    <span>{scan.riskLevel}</span>
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{formatTime(scan.timestamp)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{Math.floor(scan.duration / 60)}m {scan.duration % 60}s</span>
                    </div>
                  </div>
                  <span className="font-medium">
                    {scan.vulnerabilitiesFound} vulnerabilities
                  </span>
                </div>
              </div>
              
              <Button 
                variant="ghost" 
                size="sm" 
                className="ml-4 hover:bg-primary hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectScan(scan);
                }}
              >
                View Results
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}