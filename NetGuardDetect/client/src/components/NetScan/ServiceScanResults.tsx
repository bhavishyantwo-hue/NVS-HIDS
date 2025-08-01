import { Settings, Shield, Award, Lock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useEffect, useRef } from "react";
import { mockScanData } from "@/lib/mockData";

interface ServiceScanResultsProps {
  scanData: {
    targetIp: string;
    scanType: string;
    duration: number;
  };
}

export function ServiceScanResults({ scanData }: ServiceScanResultsProps) {
  const data = mockScanData.service;
  const chartRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    initializeChart();
  }, []);

  const initializeChart = async () => {
    if (typeof window !== 'undefined' && chartRef.current) {
      const Chart = (await import('chart.js/auto')).default;
      
      const serviceTypes = data.services.reduce((acc: any, service) => {
        const type = service.service.toUpperCase();
        acc[type] = (acc[type] || 0) + 1;
        return acc;
      }, {});

      new Chart(chartRef.current, {
        type: 'bar',
        data: {
          labels: Object.keys(serviceTypes),
          datasets: [{
            label: 'Service Detection',
            data: Object.values(serviceTypes),
            backgroundColor: [
              'hsl(217, 91%, 60%)',
              'hsl(160, 81%, 44%)',
              'hsl(43, 96%, 56%)',
              'hsl(25, 95%, 53%)'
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
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 9) return 'text-green-600 dark:text-green-400';
    if (confidence >= 7) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Service Detection Chart & SSL Info */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
          <CardHeader>
            <CardTitle className="text-lg">Service Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <canvas ref={chartRef} width="300" height="200"></canvas>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.1s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Lock className="mr-2 h-5 w-5 text-secondary" />
              SSL/TLS Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Protocol</span>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                  {data.sslInfo.protocol}
                </Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Cipher Suite</span>
                <span className="text-xs text-gray-600 dark:text-gray-300">{data.sslInfo.cipher}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Certificate</span>
                <span className="text-xs text-gray-600 dark:text-gray-300">{data.sslInfo.certificate}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <span className="text-sm font-medium">Issuer</span>
                <span className="text-xs text-gray-600 dark:text-gray-300">{data.sslInfo.issuer}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Service Information */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Settings className="mr-2 h-5 w-5 text-primary" />
            Service Detection Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Port</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>Extra Info</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>CPE</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.services.map((service, index) => (
                <TableRow key={index} className="animate-table-row" style={{animationDelay: `${0.3 + index * 0.1}s`}}>
                  <TableCell className="font-medium">{service.port}</TableCell>
                  <TableCell>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                      {service.service}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{service.product}</TableCell>
                  <TableCell>{service.version}</TableCell>
                  <TableCell className="max-w-xs truncate text-xs">{service.extraInfo}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Progress value={service.confidence * 10} className="w-16 h-2" />
                      <span className={`text-sm font-bold ${getConfidenceColor(service.confidence)}`}>
                        {service.confidence}/10
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-gray-500 max-w-xs truncate">{service.cpe}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Service Security Assessment */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.4s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Shield className="mr-2 h-5 w-5 text-accent" />
            Service Security Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-green-800 dark:text-green-400">Secure Services</span>
                <Award className="h-5 w-5 text-green-600" />
              </div>
              <div className="text-lg font-bold text-green-600 mb-1">1</div>
              <div className="text-xs text-green-600">HTTPS with TLS 1.3</div>
            </div>
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-400">Needs Update</span>
                <Settings className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="text-lg font-bold text-yellow-600 mb-1">2</div>
              <div className="text-xs text-yellow-600">SSH, Apache versions</div>
            </div>
            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-red-800 dark:text-red-400">Vulnerable</span>
                <Shield className="h-5 w-5 text-red-600" />
              </div>
              <div className="text-lg font-bold text-red-600 mb-1">0</div>
              <div className="text-xs text-red-600">No critical vulnerabilities</div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
            <h4 className="text-sm font-medium text-blue-800 dark:text-blue-400 mb-2">Service Recommendations</h4>
            <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>• Update SSH to latest version (8.9p1 → 9.0+)</li>
              <li>• Consider disabling HTTP (port 80) and redirect to HTTPS</li>
              <li>• Implement fail2ban for SSH brute force protection</li>
              <li>• Review Apache configuration for security headers</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}