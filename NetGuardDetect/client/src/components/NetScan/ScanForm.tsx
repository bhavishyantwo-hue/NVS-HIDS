import { useState } from "react";
import { Play, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ScanFormProps {
  onScan: (ip: string, scanType: string) => void;
  isScanning: boolean;
}

export function ScanForm({ onScan, isScanning }: ScanFormProps) {
  const [ipAddress, setIpAddress] = useState("");
  const [scanType, setScanType] = useState("quick");

  const handleScan = () => {
    if (!ipAddress.trim()) {
      alert("Please enter an IP address");
      return;
    }
    onScan(ipAddress, scanType);
  };

  const handleQuickScan = () => {
    const currentNetworkIp = "192.168.1.1";
    setIpAddress(currentNetworkIp);
    onScan(currentNetworkIp, "quick");
  };

  return (
    <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border animate-slide-up">
      <CardHeader>
        <CardTitle>Network Scanner</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="animate-fade-in" style={{animationDelay: '0.1s'}}>
            <Label htmlFor="ip-input" className="block text-sm font-medium mb-2">Target IP Address</Label>
            <Input
              id="ip-input"
              type="text"
              placeholder="192.168.1.1"
              value={ipAddress}
              onChange={(e) => setIpAddress(e.target.value)}
              className="w-full transition-all duration-200 focus:scale-[1.02]"
              disabled={isScanning}
            />
          </div>
          <div className="animate-fade-in" style={{animationDelay: '0.2s'}}>
            <Label className="block text-sm font-medium mb-2">Scan Type</Label>
            <Select value={scanType} onValueChange={setScanType} disabled={isScanning}>
              <SelectTrigger className="transition-all duration-200 focus:scale-[1.02]">
                <SelectValue placeholder="Select scan type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="quick">Quick Scan</SelectItem>
                <SelectItem value="comprehensive">Full Vulnerability Scan</SelectItem>
                <SelectItem value="ping">Ping Scan</SelectItem>
                <SelectItem value="port">Port Scan</SelectItem>
                <SelectItem value="service">Service Detection</SelectItem>
                <SelectItem value="os">OS Detection</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex space-x-4 mt-4 animate-fade-in" style={{animationDelay: '0.3s'}}>
          <Button
            onClick={handleScan}
            disabled={isScanning}
            className="bg-primary hover:bg-blue-600 text-white hover:scale-105 transition-all duration-200"
          >
            <Play className="mr-2 h-4 w-4" />
            {isScanning ? "Scanning..." : "Start Scan"}
          </Button>
          <Button
            onClick={handleQuickScan}
            disabled={isScanning}
            className="bg-secondary hover:bg-green-600 text-white hover:scale-105 transition-all duration-200"
          >
            <Zap className="mr-2 h-4 w-4" />
            Quick Scan
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
