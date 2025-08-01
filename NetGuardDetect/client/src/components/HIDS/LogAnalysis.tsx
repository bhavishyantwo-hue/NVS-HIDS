import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

interface LogEvent {
  type: "error" | "warning" | "info";
  title: string;
  description: string;
  count?: number;
}

export function LogAnalysis() {
  const [logEvents, setLogEvents] = useState<LogEvent[]>([
    { type: "error", title: "Failed SSH Attempts", description: "Source: 192.168.1.100", count: 3 },
    { type: "info", title: "Successful Login", description: "15:42:33 - Normal behavior" },
    { type: "warning", title: "Unusual Process", description: "High CPU usage detected" }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogEvents(prev => prev.map(event => 
        event.count ? { ...event, count: Math.floor(Math.random() * 5) + 1 } : event
      ));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getEventStyle = (type: string) => {
    switch (type) {
      case "error":
        return "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-400";
      case "warning":
        return "bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 text-yellow-800 dark:text-yellow-400";
      default:
        return "bg-gray-50 dark:bg-gray-700";
    }
  };

  return (
    <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Search className="text-accent mr-2 h-5 w-5" />
          Log Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {logEvents.map((event, index) => (
            <div key={index} className={`p-3 rounded-lg ${getEventStyle(event.type)}`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{event.title}</span>
                {event.count && (
                  <span className="text-xs">{event.count} attempts</span>
                )}
              </div>
              <p className="text-xs mt-1">{event.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
