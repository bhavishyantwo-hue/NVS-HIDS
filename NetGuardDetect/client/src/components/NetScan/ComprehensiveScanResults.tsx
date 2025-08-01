import { Shield, Server, Clock, AlertTriangle, Network, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useEffect, useRef } from "react";
import { mockScanData, mockVulnerabilities } from "@/lib/mockData";
import { exportToCSV, exportToPDF, exportToExcel } from "@/lib/exportUtils";
import { Button } from "@/components/ui/button";
import { FileDown, FileText, FileSpreadsheet } from "lucide-react";

interface ComprehensiveScanResultsProps {
  scanData: {
    targetIp: string;
    scanType: string;
    duration: number;
  };
}

export function ComprehensiveScanResults({ scanData }: ComprehensiveScanResultsProps) {
  const data = mockScanData.comprehensive;
  const portData = mockScanData.port;
  const serviceData = mockScanData.service;
  const osData = mockScanData.os;
  const chartRef = useRef<HTMLCanvasElement>(null);
  const latencyChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    initializeCharts();
  }, []);

  const initializeCharts = async () => {
    if (typeof window !== 'undefined') {
      const Chart = (await import('chart.js/auto')).default;
      
      // Risk Score Gauge Chart
      if (chartRef.current) {
        new Chart(chartRef.current, {
          type: 'doughnut',
          data: {
            labels: ['Risk Score', 'Safe Zone'],
            datasets: [{
              data: [data.summary.riskScore, 10 - data.summary.riskScore],
              backgroundColor: [
                data.summary.riskScore >= 7 ? 'hsl(0, 72%, 51%)' : 
                data.summary.riskScore >= 4 ? 'hsl(43, 96%, 56%)' : 'hsl(160, 81%, 44%)',
                'hsl(215, 16%, 90%)'
              ],
              borderWidth: 0
            }]
          },
          options: {
            responsive: true,
            cutout: '70%',
            animation: {
              duration: 2000,
              easing: 'easeInOutQuart'
            },
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                callbacks: {
                  label: function(context) {
                    if (context.dataIndex === 0) {
                      return `Risk Score: ${data.summary.riskScore}/10`;
                    }
                    return '';
                  }
                }
              }
            }
          }
        });
      }

      // Latency Chart
      if (latencyChartRef.current) {
        new Chart(latencyChartRef.current, {
          type: 'line',
          data: {
            labels: ['Min', 'Average', 'Max'],
            datasets: [{
              label: 'Latency (ms)',
              data: [1.2, 3.4, 8.7],
              borderColor: 'hsl(217, 91%, 60%)',
              backgroundColor: 'hsl(217, 91%, 60%, 0.1)',
              fill: true,
              tension: 0.4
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
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                title: {
                  display: true,
                  text: 'Milliseconds'
                }
              }
            }
          }
        });
      }
    }
  };

  const handleExport = (format: 'csv' | 'pdf' | 'excel') => {
    const filename = `comprehensive_scan_${scanData.targetIp.replace(/[./]/g, '_')}_${Date.now()}`;
    const exportData = [
      ...mockVulnerabilities,
      ...portData.openPorts.map(port => ({
        type: 'Port',
        port: port.port,
        service: port.service,
        version: port.version,
        state: port.state
      }))
    ];
    
    switch (format) {
      case 'csv':
        exportToCSV(exportData, filename);
        break;
      case 'pdf':
        exportToPDF(exportData, filename);
        break;
      case 'excel':
        exportToExcel(exportData, filename);
        break;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'high':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Executive Summary */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center text-lg">
              <Shield className="mr-2 h-5 w-5 text-primary" />
              Executive Summary - Full Vulnerability Assessment
            </CardTitle>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExport('csv')}
                className="text-xs hover:scale-105 transition-transform duration-200"
              >
                <FileText className="mr-1 h-3 w-3" />
                CSV
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExport('pdf')}
                className="text-xs hover:scale-105 transition-transform duration-200"
              >
                <FileDown className="mr-1 h-3 w-3" />
                PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleExport('excel')}
                className="text-xs hover:scale-105 transition-transform duration-200"
              >
                <FileSpreadsheet className="mr-1 h-3 w-3" />
                Excel
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-red-800 dark:text-red-400">Critical Issues</span>
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-red-600">{data.summary.vulnerabilities}</div>
              <div className="text-xs text-red-600">Immediate attention required</div>
            </div>
            
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Open Ports</span>
                <Server className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-yellow-600">{data.summary.openPorts}</div>
              <div className="text-xs text-yellow-600">Services exposed</div>
            </div>
            
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-blue-800 dark:text-blue-400">Scan Coverage</span>
                <Activity className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-blue-600">{data.summary.totalPorts.toLocaleString()}</div>
              <div className="text-xs text-blue-600">Ports scanned</div>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Risk Score</span>
                <div className="w-16 h-16 relative">
                  <canvas ref={chartRef} width="64" height="64"></canvas>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{data.summary.riskScore}</span>
                  </div>
                </div>
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-300">Overall security rating</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Host Discovery & Latency */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.1s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Network className="mr-2 h-5 w-5 text-secondary" />
              Host Discovery
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Discovery Method</span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{data.hostDiscovery.method}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <span className="text-sm font-medium">Hosts Found</span>
                <span className="text-sm font-bold text-green-700 dark:text-green-400">{data.hostDiscovery.hostsFound}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="text-sm font-medium">Discovery Time</span>
                <span className="text-sm text-blue-700 dark:text-blue-400">{data.hostDiscovery.scanTime}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Clock className="mr-2 h-5 w-5 text-accent" />
              Scan Latency Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <canvas ref={latencyChartRef} width="300" height="150"></canvas>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <div className="text-xs text-gray-500">Average</div>
                <div className="text-sm font-bold">{data.latency.average}</div>
              </div>
              <div className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <div className="text-xs text-gray-500">Std Dev</div>
                <div className="text-sm font-bold">{data.latency.standardDeviation}</div>
              </div>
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
                <TableHead>Risk Level</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {portData.openPorts.map((port, index) => (
                <TableRow key={index} className="animate-table-row" style={{animationDelay: `${0.4 + index * 0.1}s`}}>
                  <TableCell className="font-medium">{port.port}</TableCell>
                  <TableCell>{port.protocol}</TableCell>
                  <TableCell>{port.service}</TableCell>
                  <TableCell className="max-w-xs truncate">{port.version}</TableCell>
                  <TableCell>
                    <Badge className={port.state === 'open' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'}>
                      {port.state}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={port.port === 22 || port.port === 3389 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400' 
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'}>
                      {port.port === 22 || port.port === 3389 ? 'High' : 'Medium'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Operating System Detection */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.4s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Activity className="mr-2 h-5 w-5 text-secondary" />
            Operating System Detection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Detected OS</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">{osData.detection.os}</div>
              <div className="text-xs text-gray-500">{osData.detection.version}</div>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Confidence</div>
              <div className="space-y-2">
                <div className="text-lg font-bold text-green-600">{osData.detection.confidence}%</div>
                <Progress value={osData.detection.confidence} className="h-2" />
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Uptime</div>
              <div className="text-lg font-bold text-blue-600">{osData.details.uptime.split(',')[0]}</div>
              <div className="text-xs text-gray-500">System stability</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vulnerability Detection */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.5s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <AlertTriangle className="mr-2 h-5 w-5 text-destructive" />
            Vulnerability Detection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>CVE ID</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Affected Service</TableHead>
                <TableHead>CVSS Score</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockVulnerabilities.map((vuln, index) => (
                <TableRow key={index} className="animate-table-row" style={{animationDelay: `${0.6 + index * 0.1}s`}}>
                  <TableCell className="font-medium">{vuln.cveId}</TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(vuln.severity)}>
                      {vuln.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>{vuln.service} ({vuln.port})</TableCell>
                  <TableCell className="font-bold">{vuln.cvssScore}</TableCell>
                  <TableCell className="max-w-xs truncate">{vuln.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}