import { PingScanResults } from "./PingScanResults";
import { PortScanResults } from "./PortScanResults";
import { ServiceScanResults } from "./ServiceScanResults";
import { OSScanResults } from "./OSScanResults";
import { ComprehensiveScanResults } from "./ComprehensiveScanResults";
import { FileDown, FileText, FileSpreadsheet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { exportToCSV, exportToPDF, exportToExcel } from "@/lib/exportUtils";
import { mockVulnerabilities, chartData } from "@/lib/mockData";
import { useEffect, useRef } from "react";

interface ScanResultsProps {
  scanData: {
    targetIp: string;
    scanType: string;
    duration: number;
  };
}

export function ScanResults({ scanData }: ScanResultsProps) {
  // Display different results based on scan type
  const renderScanResults = () => {
    switch (scanData.scanType) {
      case 'ping':
        return <PingScanResults scanData={scanData} />;
      case 'port':
        return <PortScanResults scanData={scanData} />;
      case 'service':
        return <ServiceScanResults scanData={scanData} />;
      case 'os':
        return <OSScanResults scanData={scanData} />;
      case 'comprehensive':
        return <ComprehensiveScanResults scanData={scanData} />;
      case 'quick':
      default:
        return <QuickScanResults scanData={scanData} />;
    }
  };

  return renderScanResults();
}

// Quick scan component for backward compatibility
function QuickScanResults({ scanData }: ScanResultsProps) {
  const pieChartRef = useRef<HTMLCanvasElement>(null);
  const barChartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    initializeCharts();
  }, []);

  const initializeCharts = async () => {
    if (typeof window !== 'undefined') {
      const Chart = (await import('chart.js/auto')).default;
      
      // Pie Chart - Open Ports Distribution
      if (pieChartRef.current) {
        new Chart(pieChartRef.current, {
          type: 'pie',
          data: {
            labels: chartData.openPorts.labels,
            datasets: [{
              data: chartData.openPorts.data,
              backgroundColor: [
                'hsl(217, 91%, 60%)',
                'hsl(160, 81%, 44%)',
                'hsl(43, 96%, 56%)',
                'hsl(25, 95%, 53%)',
                'hsl(338, 75%, 59%)'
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

      // Bar Chart - Vulnerability Severity
      if (barChartRef.current) {
        new Chart(barChartRef.current, {
          type: 'bar',
          data: {
            labels: chartData.vulnerabilitySeverity.labels,
            datasets: [{
              label: 'Vulnerabilities',
              data: chartData.vulnerabilitySeverity.data,
              backgroundColor: [
                'hsl(0, 72%, 51%)',   // Critical - Red
                'hsl(25, 95%, 53%)',  // High - Orange
                'hsl(43, 96%, 56%)',  // Medium - Yellow
                'hsl(160, 81%, 44%)'  // Low - Green
              ],
              borderRadius: 8,
              borderSkipped: false,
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
                ticks: {
                  stepSize: 1
                }
              }
            }
          }
        });
      }
    }
  };

  const handleExport = (format: 'csv' | 'pdf' | 'excel') => {
    const filename = `scan_results_${scanData.targetIp.replace(/[./]/g, '_')}_${Date.now()}`;
    
    switch (format) {
      case 'csv':
        exportToCSV(mockVulnerabilities, filename);
        break;
      case 'pdf':
        exportToPDF(mockVulnerabilities, filename);
        break;
      case 'excel':
        exportToExcel(mockVulnerabilities, filename);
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
      {/* Scan Summary */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">
              Quick Scan Results - {scanData.targetIp}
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-primary">{scanData.duration}s</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Scan Duration</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-secondary">5</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Open Ports</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-accent">3</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Services</div>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-2xl font-bold text-destructive">5</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Vulnerabilities</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.1s'}}>
          <CardHeader>
            <CardTitle className="text-lg">Open Ports Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <canvas ref={pieChartRef} width="300" height="300"></canvas>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
          <CardHeader>
            <CardTitle className="text-lg">Vulnerability Severity</CardTitle>
          </CardHeader>
          <CardContent>
            <canvas ref={barChartRef} width="300" height="300"></canvas>
          </CardContent>
        </Card>
      </div>

      {/* Vulnerability Details */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.3s'}}>
        <CardHeader>
          <CardTitle className="text-lg">Vulnerability Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>CVE ID</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Port</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>CVSS Score</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockVulnerabilities.map((vulnerability, index) => (
                <TableRow key={index} className="animate-table-row" style={{animationDelay: `${0.4 + index * 0.1}s`}}>
                  <TableCell className="font-medium">{vulnerability.cveId}</TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(vulnerability.severity)}>
                      {vulnerability.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>{vulnerability.port}</TableCell>
                  <TableCell>{vulnerability.service}</TableCell>
                  <TableCell className="font-bold">{vulnerability.cvssScore}</TableCell>
                  <TableCell className="max-w-xs truncate">{vulnerability.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}