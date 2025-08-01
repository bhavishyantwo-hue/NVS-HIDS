import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2, Network, Search, Shield } from "lucide-react";

interface ScanProgressProps {
  isScanning: boolean;
  scanType: string;
  targetIp: string;
  estimatedDuration: number;
}

export function ScanProgress({ isScanning, scanType, targetIp, estimatedDuration }: ScanProgressProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('');
  const [timeElapsed, setTimeElapsed] = useState(0);

  const scanSteps = {
    ping: ['Initializing ping scan', 'Discovering active hosts', 'Analyzing network topology', 'Generating report'],
    port: ['Starting port scan', 'Scanning common ports', 'Identifying open services', 'Analyzing firewall rules', 'Finalizing results'],
    service: ['Detecting services', 'Fingerprinting protocols', 'Analyzing SSL/TLS', 'Checking versions', 'Compiling service data'],
    os: ['Starting OS detection', 'Analyzing TCP fingerprints', 'Checking system responses', 'Determining OS version', 'Confidence analysis'],
    comprehensive: ['Initializing comprehensive scan', 'Host discovery', 'Port scanning', 'Service detection', 'OS fingerprinting', 'Vulnerability assessment', 'Generating detailed report'],
    quick: ['Quick scan initiated', 'Checking connectivity', 'Basic port scan', 'Summary analysis']
  };

  const steps = scanSteps[scanType as keyof typeof scanSteps] || scanSteps.quick;

  useEffect(() => {
    if (!isScanning) {
      setProgress(0);
      setTimeElapsed(0);
      setCurrentStep('');
      return;
    }

    const interval = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
      
      const expectedProgress = Math.min((timeElapsed / estimatedDuration) * 100, 95);
      const stepIndex = Math.floor((expectedProgress / 100) * steps.length);
      const currentStepText = steps[Math.min(stepIndex, steps.length - 1)];
      
      setProgress(expectedProgress);
      setCurrentStep(currentStepText);
    }, 1000);

    return () => clearInterval(interval);
  }, [isScanning, timeElapsed, estimatedDuration, steps]);

  if (!isScanning) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Loader2 className="mr-2 h-5 w-5 text-primary animate-spin" />
          Scanning in Progress
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm font-medium">Target: {targetIp}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Scan Type: {scanType.charAt(0).toUpperCase() + scanType.slice(1)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{Math.round(progress)}%</p>
            <p className="text-xs text-gray-500">{formatTime(timeElapsed)} elapsed</p>
          </div>
        </div>

        <Progress value={progress} className="h-3" />

        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {scanType === 'ping' && <Network className="h-4 w-4 text-primary animate-pulse" />}
            {scanType === 'port' && <Search className="h-4 w-4 text-primary animate-pulse" />}
            {scanType === 'service' && <Shield className="h-4 w-4 text-primary animate-pulse" />}
            {(scanType === 'os' || scanType === 'comprehensive') && <Loader2 className="h-4 w-4 text-primary animate-spin" />}
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">{currentStep}</p>
        </div>

        {scanType === 'comprehensive' && (
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-xs text-blue-700 dark:text-blue-300">
              <Shield className="inline h-3 w-3 mr-1" />
              Comprehensive scans include vulnerability assessment and may take longer to complete
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}