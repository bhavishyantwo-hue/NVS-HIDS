import { Monitor, Info, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { mockScanData } from "@/lib/mockData";

interface OSScanResultsProps {
  scanData: {
    targetIp: string;
    scanType: string;
    duration: number;
  };
}

export function OSScanResults({ scanData }: OSScanResultsProps) {
  const data = mockScanData.os;

  const getConfidenceLevel = (confidence: number) => {
    if (confidence >= 90) return { level: "Very High", color: "text-green-600 dark:text-green-400", bgColor: "bg-green-50 dark:bg-green-900/20" };
    if (confidence >= 75) return { level: "High", color: "text-blue-600 dark:text-blue-400", bgColor: "bg-blue-50 dark:bg-blue-900/20" };
    if (confidence >= 50) return { level: "Medium", color: "text-yellow-600 dark:text-yellow-400", bgColor: "bg-yellow-50 dark:bg-yellow-900/20" };
    return { level: "Low", color: "text-red-600 dark:text-red-400", bgColor: "bg-red-50 dark:bg-red-900/20" };
  };

  const confidenceInfo = getConfidenceLevel(data.detection.confidence);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* OS Detection Overview */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Monitor className="mr-2 h-5 w-5 text-primary" />
              Operating System Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Detected OS</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                  {data.detection.os}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {data.detection.version}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Kernel</div>
                  <div className="text-sm font-medium">{data.detection.kernel}</div>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Architecture</div>
                  <div className="text-sm font-medium">{data.detection.architecture}</div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-xs text-gray-500 mb-1">OS Fingerprint</div>
                <div className="text-sm font-medium">{data.detection.fingerprint}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.1s'}}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <AlertCircle className="mr-2 h-5 w-5 text-accent" />
              Confidence Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className={`p-4 ${confidenceInfo.bgColor} rounded-lg border`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Detection Confidence</span>
                  <Badge className={`${confidenceInfo.color} bg-transparent border-current`}>
                    {confidenceInfo.level}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Accuracy Score</span>
                    <span className="font-bold">{data.detection.confidence}%</span>
                  </div>
                  <Progress value={data.detection.confidence} className="h-3" />
                </div>
                <div className="mt-3 text-xs text-gray-600 dark:text-gray-300">
                  Based on TCP/IP stack fingerprinting, service banners, and behavioral analysis
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium">TCP Sequence</span>
                  <span className="text-xs text-gray-600 dark:text-gray-300">Analyzed</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium">IP ID Sequence</span>
                  <span className="text-xs text-gray-600 dark:text-gray-300">Incremental</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <span className="text-sm font-medium">Service Fingerprints</span>
                  <span className="text-xs text-gray-600 dark:text-gray-300">3 Matches</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Details */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.2s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Info className="mr-2 h-5 w-5 text-secondary" />
            System Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">System Uptime</span>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <div className="text-lg font-bold text-green-600">{data.details.uptime}</div>
                <div className="text-xs text-gray-500">Last boot: {data.details.lastBoot}</div>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Hostname</span>
                </div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">{data.details.hostname}</div>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Timezone</span>
                </div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">{data.details.timezone}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700">
                <h4 className="text-sm font-medium text-blue-800 dark:text-blue-400 mb-3">TCP Sequence Analysis</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs text-blue-700 dark:text-blue-300">Classification</span>
                    <span className="text-xs font-medium text-blue-900 dark:text-blue-100">{data.tcpSequence.class}</span>
                  </div>
                  <div className="text-xs text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-800/30 p-2 rounded font-mono">
                    {data.tcpSequence.values}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700">
                <h4 className="text-sm font-medium text-green-800 dark:text-green-400 mb-2">Security Assessment</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-green-700 dark:text-green-300">Modern OS version detected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-green-700 dark:text-green-300">TCP sequence randomization active</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="h-3 w-3 text-yellow-500" />
                    <span className="text-xs text-yellow-700 dark:text-yellow-300">Consider OS hardening measures</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Version Information Details */}
      <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up" style={{animationDelay: '0.3s'}}>
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <Monitor className="mr-2 h-5 w-5 text-accent" />
            Detailed Version Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">OS Family</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">Linux</div>
              <div className="text-xs text-gray-500">Unix-like Operating System</div>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Distribution</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">Ubuntu</div>
              <div className="text-xs text-gray-500">Debian-based Distribution</div>
            </div>
            
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">Release Codename</div>
              <div className="text-lg font-bold text-gray-900 dark:text-white">Jammy Jellyfish</div>
              <div className="text-xs text-gray-500">LTS Release</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-700">
            <h4 className="text-sm font-medium text-amber-800 dark:text-amber-400 mb-2">OS Detection Methodology</h4>
            <div className="text-sm text-amber-700 dark:text-amber-300 space-y-1">
              <div>• TCP/IP fingerprinting analysis of packet characteristics</div>
              <div>• Service banner grabbing and version identification</div>
              <div>• Network stack behavior analysis</div>
              <div>• Protocol implementation quirks detection</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}