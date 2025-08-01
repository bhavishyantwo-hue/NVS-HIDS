import { Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

interface FileCheck {
  file: string;
  status: "unchanged" | "modified";
  time: string;
}

export function FileIntegrityMonitor() {
  const [fileChecks, setFileChecks] = useState<FileCheck[]>([
    { file: "/etc/passwd", status: "unchanged", time: "2m ago" },
    { file: "/var/log/auth.log", status: "modified", time: "5m ago" },
    { file: "/etc/hosts", status: "unchanged", time: "10m ago" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFileChecks(prev => prev.map(check => ({
        ...check,
        time: `${Math.floor(Math.random() * 10) + 1}m ago`
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shield className="text-secondary mr-2 h-5 w-5" />
          File Integrity Monitoring
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {fileChecks.map((check, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg ${
                check.status === "modified"
                  ? "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700"
                  : "bg-gray-50 dark:bg-gray-700"
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  check.status === "modified" ? "bg-yellow-500 animate-pulse" : "bg-green-500"
                }`}></div>
                <span className="text-sm">{check.file} - {check.status === "modified" ? "Modified" : "Unchanged"}</span>
              </div>
              <span className="text-xs text-gray-500">{check.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
