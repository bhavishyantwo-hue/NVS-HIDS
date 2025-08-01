import { Activity, Network, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { mockScanData } from "@/lib/mockData";

interface PingScanResultsProps {
  scanData: {
    targetIp: string;
    scanType: string;
    duration: number;
  };
}

export function PingScanResults({ scanData }: PingScanResultsProps) {
  const data = mockScanData.ping;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Host Discovery */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Network className="mr-2 h-5 w-5 text-primary" />
            Host Discovery
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>IP Address</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Response Time</TableHead>
                <TableHead>Hostname</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.hostDiscovery.map((host, index) => (
                <TableRow key={index} className="animate-table-row" style={{animationDelay: `${index * 0.1}s`}}>
                  <TableCell className="font-medium">{host.ip}</TableCell>
                  <TableCell>
                    <Badge className={host.status === 'up' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                      : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'}>
                      {host.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{host.responseTime}</TableCell>
                  <TableCell>{host.hostname}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Network Mapping & Reachability */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Activity className="mr-2 h-5 w-5 text-secondary" />
              Network Mapping
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Network Range</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.networkMapping.networkRange}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Subnet Mask</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.networkMapping.subnetMask}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Total Hosts</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.networkMapping.totalHosts}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Active Hosts</span>
                <span className="text-sm font-bold text-green-700 dark:text-green-400">{data.networkMapping.activeHosts}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.3s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <CheckCircle className="mr-2 h-5 w-5 text-accent" />
              Reachability Check
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Success Rate</span>
                <span className="text-sm font-bold text-green-700 dark:text-green-400">{data.reachabilityCheck.successRate}%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Average Latency</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.reachabilityCheck.averageLatency}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Packet Loss</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.reachabilityCheck.packetLoss}%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Jitter</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.reachabilityCheck.jitter}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}