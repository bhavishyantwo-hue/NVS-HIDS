import { Shield, Server, MapPin, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef } from "react";
import { mockScanData } from "@/lib/mockData";

interface PortScanResultsProps {
  scanData: {
    targetIp: string;
    scanType: string;
    duration: number;
  };
}

export function PortScanResults({ scanData }: PortScanResultsProps) {
  const data = mockScanData.port;
  const chartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    initializeChart();
  }, []);

  const initializeChart = async () => {
    if (typeof window !== 'undefined' && chartRef.current) {
      const Chart = (await import('chart.js/auto')).default;
      
      const portStates = data.openPorts.reduce((acc: any, port) => {
        acc[port.state] = (acc[port.state] || 0) + 1;
        return acc;
      }, {});

      new Chart(chartRef.current, {
        type: 'doughnut',
        data: {
          labels: Object.keys(portStates),
          datasets: [{
            data: Object.values(portStates),
            backgroundColor: [
              'hsl(160, 81%, 44%)', // open - green
              'hsl(43, 96%, 56%)',  // filtered - yellow
              'hsl(0, 72%, 51%)'    // closed - red
            ],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          animation: {
            duration: 2000,
            easing: 'easeInOutQuart'
          },
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                padding: 20,
                usePointStyle: true
              }
            }
          }
        }
      });
    }
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case 'open':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'filtered':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'closed':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Port Status Chart */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
          <CardHeader>
            <CardTitle className="text-lg">Port Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <canvas ref={chartRef} width="300" height="300"></canvas>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.1s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Shield className="mr-2 h-5 w-5 text-primary" />
              Firewall Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Status</span>
                <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                  {data.firewallDetection.status}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Type</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.firewallDetection.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Filtered Ports</span>
                <span className="text-sm font-bold text-yellow-600">{data.firewallDetection.filteredPorts}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Stealthed Ports</span>
                <span className="text-sm font-bold text-red-600">{data.firewallDetection.stealthedPorts}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Server className="mr-2 h-5 w-5 text-secondary" />
              OS Fingerprint
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Operating System</span>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-2 rounded">
                {data.osFingerprint.os}
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Confidence</span>
                <span className="text-sm font-bold text-green-600">{data.osFingerprint.confidence}%</span>
              </div>
              <div className="text-xs text-gray-500">{data.osFingerprint.details}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Open Ports Table */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.3s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Server className="mr-2 h-5 w-5 text-primary" />
            Open Ports & Services
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Port</TableHead>
                <TableHead>Protocol</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>State</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.openPorts.map((port, index) => (
                <TableRow key={index} className="animate-table-row" style={{animationDelay: `${0.4 + index * 0.1}s`}}>
                  <TableCell className="font-medium">{port.port}</TableCell>
                  <TableCell>{port.protocol}</TableCell>
                  <TableCell>{port.service}</TableCell>
                  <TableCell className="max-w-xs truncate">{port.version}</TableCell>
                  <TableCell>
                    <Badge className={getStateColor(port.state)}>
                      {port.state}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Network Topology */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.5s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <MapPin className="mr-2 h-5 w-5 text-accent" />
            Network Topology
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Gateway</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.networkTopology.gateway}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Hops to Target</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.networkTopology.hops}</span>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">Route Path</h4>
              <div className="space-y-2">
                {data.networkTopology.route.map((hop, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs">
                      {index + 1}
                    </span>
                    <span className="text-gray-600 dark:text-gray-300">{hop}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vulnerability Assessment */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.6s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <AlertTriangle className="mr-2 h-5 w-5 text-destructive" />
            Port-Based Vulnerability Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-red-800 dark:text-red-400">High Risk Ports</span>
                <span className="text-lg font-bold text-red-600">2</span>
              </div>
              <div className="text-xs text-red-600">SSH (22), RDP (3389)</div>
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Medium Risk Ports</span>
                <span className="text-lg font-bold text-yellow-600">2</span>
              </div>
              <div className="text-xs text-yellow-600">HTTP (80), HTTPS (443)</div>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-800 dark:text-green-400">Low Risk Ports</span>
                <span className="text-lg font-bold text-green-600">1</span>
              </div>
              <div className="text-xs text-green-600">FTP (21) - Filtered</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}