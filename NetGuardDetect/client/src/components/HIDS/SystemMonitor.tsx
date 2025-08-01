import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Cpu, HardDrive, MemoryStick, Wifi } from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";

export function SystemMonitor() {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const { systemData, isConnected } = useWebSocket();
  const [chartData, setChartData] = useState({
    labels: ['10:20', '10:21', '10:22', '10:23', '10:24', '10:25'],
    cpuData: [45, 59, 60, 61, 56, 55],
    memoryData: [28, 48, 40, 39, 46, 27]
  });

  useEffect(() => {
    // Update chart data when new system data arrives
    if (systemData.timestamp) {
      const newTime = new Date(systemData.timestamp).toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      
      setChartData(prev => ({
        labels: [...prev.labels.slice(1), newTime],
        cpuData: [...prev.cpuData.slice(1), systemData.cpu],
        memoryData: [...prev.memoryData.slice(1), systemData.memory]
      }));
    }
  }, [systemData]);

  useEffect(() => {
    initializeChart();
  }, [chartData]);

  const initializeChart = async () => {
    if (typeof window !== 'undefined' && chartRef.current) {
      const Chart = (await import('chart.js/auto')).default;
      
      // Destroy existing chart if it exists
      const existingChart = Chart.getChart(chartRef.current);
      if (existingChart) {
        existingChart.destroy();
      }
      
      new Chart(chartRef.current, {
        type: 'line',
        data: {
          labels: chartData.labels,
          datasets: [
            {
              label: 'CPU Usage',
              data: chartData.cpuData,
              borderColor: 'hsl(217, 91%, 60%)',
              backgroundColor: 'hsl(217, 91%, 60%, 0.1)',
              tension: 0.4,
              fill: true
            },
            {
              label: 'Memory Usage',
              data: chartData.memoryData,
              borderColor: 'hsl(160, 81%, 44%)',
              backgroundColor: 'hsl(160, 81%, 44%, 0.1)',
              tension: 0.4,
              fill: true
            }
          ]
        },
        options: {
          responsive: true,
          animation: {
            duration: 500,
            easing: 'easeInOutQuart'
          },
          plugins: {
            legend: {
              position: 'top',
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100
            }
          }
        }
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Connection Status */}
      <div className="flex items-center space-x-2 mb-4">
        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {isConnected ? 'Real-time monitoring active' : 'Connecting to monitoring service...'}
        </span>
      </div>

      {/* Real-time Metrics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Cpu className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">CPU Usage</span>
              </div>
              <span className="text-lg font-bold text-primary">{systemData.cpu}%</span>
            </div>
            <Progress value={systemData.cpu} className="h-2" />
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.1s'}}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <MemoryStick className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium">Memory</span>
              </div>
              <span className="text-lg font-bold text-secondary">{systemData.memory}%</span>
            </div>
            <Progress value={systemData.memory} className="h-2" />
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <HardDrive className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium">Disk Usage</span>
              </div>
              <span className="text-lg font-bold text-accent">{systemData.disk}%</span>
            </div>
            <Progress value={systemData.disk} className="h-2" />
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.3s'}}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Wifi className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium">Network I/O</span>
              </div>
              <span className="text-lg font-bold text-destructive">{systemData.network} MB/s</span>
            </div>
            <div className="text-xs text-gray-500">Real-time network activity</div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Chart */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.4s'}}>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">System Performance Trends</CardTitle>
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <span className="text-xs text-gray-500">{isConnected ? 'Live' : 'Offline'}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <canvas ref={chartRef} width="800" height="300"></canvas>
        </CardContent>
      </Card>
    </div>
  );
}