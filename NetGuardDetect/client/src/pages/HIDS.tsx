import { Home, Eye, Shield, Cpu, FileText, AlertTriangle, Database } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SystemMonitor } from "@/components/HIDS/SystemMonitor";
import { FileIntegrityMonitor } from "@/components/HIDS/FileIntegrityMonitor";
import { LogAnalysis } from "@/components/HIDS/LogAnalysis";
import { AlertsPanel } from "@/components/HIDS/AlertsPanel";

export default function HIDS() {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="bg-light-card dark:bg-dark-card shadow-lg border-b border-gray-200 dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Link href="/">
                <Button variant="ghost" size="sm" className="hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Home className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                </Button>
              </Link>
              <Eye className="text-secondary h-6 w-6" />
              <h1 className="text-xl font-bold">Host Intrusion Detection System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Real-time Monitoring</span>
                <span className="text-xs text-gray-500">
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <div className="p-6 space-y-6">
        {/* Status Overview */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">System Status</p>
                  <p className="text-xl font-bold text-secondary">Secure</p>
                </div>
                <Shield className="text-secondary text-2xl h-8 w-8 animate-pulse-slow" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active Processes</p>
                  <p className="text-xl font-bold text-primary">1,247</p>
                </div>
                <Cpu className="text-primary text-2xl h-8 w-8" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">File Changes</p>
                  <p className="text-xl font-bold text-accent">23</p>
                </div>
                <FileText className="text-accent text-2xl h-8 w-8" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Alerts Today</p>
                  <p className="text-xl font-bold text-destructive">5</p>
                </div>
                <AlertTriangle className="text-destructive text-2xl h-8 w-8" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Real-time Monitoring Sections */}
        <div className="grid lg:grid-cols-2 gap-6">
          <SystemMonitor />
          <FileIntegrityMonitor />
        </div>

        {/* Log Analysis and Alerts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <LogAnalysis />
          <AlertsPanel />
        </div>

        {/* Detection Techniques and Data Storage */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Detection Techniques */}
          <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
            <div className="p-6 border-b border-gray-200 dark:border-dark-border">
              <h3 className="text-lg font-semibold flex items-center">
                <AlertTriangle className="text-primary mr-2 h-5 w-5" />
                Detection Techniques
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <AlertTriangle className="text-primary text-2xl h-8 w-8 mb-2 mx-auto" />
                  <p className="text-sm font-medium">Anomaly Detection</p>
                  <p className="text-xs text-gray-500">Active</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <Shield className="text-secondary text-2xl h-8 w-8 mb-2 mx-auto" />
                  <p className="text-sm font-medium">Signature Based</p>
                  <p className="text-xs text-gray-500">Active</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <Cpu className="text-accent text-2xl h-8 w-8 mb-2 mx-auto" />
                  <p className="text-sm font-medium">Machine Learning</p>
                  <p className="text-xs text-gray-500">Learning</p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <Eye className="text-primary text-2xl h-8 w-8 mb-2 mx-auto" />
                  <p className="text-sm font-medium">Network Analysis</p>
                  <p className="text-xs text-gray-500">Monitoring</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Data Storage and Retention */}
          <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
            <div className="p-6 border-b border-gray-200 dark:border-dark-border">
              <h3 className="text-lg font-semibold flex items-center">
                <Database className="text-secondary mr-2 h-5 w-5" />
                Data Storage & Retention
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Log Storage Used</span>
                  <span className="text-sm font-medium">2.3TB / 5TB</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: "46%" }}></div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm font-medium">Retention Period</p>
                    <p className="text-xs text-gray-500">90 days</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm font-medium">Backup Status</p>
                    <p className="text-xs text-green-600">Healthy</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
