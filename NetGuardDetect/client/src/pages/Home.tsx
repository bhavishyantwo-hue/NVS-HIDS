import { Shield, Network, Eye, ChartLine, Clock, Download } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-light-bg dark:bg-dark-bg">
      {/* Header */}
      <header className="bg-light-card dark:bg-dark-card shadow-lg border-b border-gray-200 dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <Shield className="text-primary text-2xl h-8 w-8" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">CyberSecure Pro</h1>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Advanced Cybersecurity Suite
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Professional network vulnerability scanning and host-based intrusion detection for comprehensive security monitoring.
            </p>
          </div>

          {/* Main Action Buttons */}
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* NET-SCAN Button */}
            <Link href="/net-scan">
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-primary to-blue-600 p-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-blue-200 dark:border-blue-800">
                  <div className="relative overflow-hidden">
                    <Network className="h-16 w-16 text-white mb-4 mx-auto animate-pulse-slow" />
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-scan"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">NET-SCAN</h3>
                  <p className="text-blue-100">Network Vulnerability Scanner</p>
                  <div className="mt-4 text-sm text-blue-200 flex items-center justify-center">
                    <ChartLine className="mr-2 h-4 w-4" />
                    Comprehensive network analysis
                  </div>
                </div>
              </div>
            </Link>

            {/* H-IDS Button */}
            <Link href="/hids">
              <div className="group cursor-pointer">
                <div className="bg-gradient-to-br from-secondary to-green-600 p-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-green-200 dark:border-green-800">
                  <div className="relative overflow-hidden">
                    <Eye className="h-16 w-16 text-white mb-4 mx-auto animate-monitor" />
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">H-IDS</h3>
                  <p className="text-green-100">Host Intrusion Detection</p>
                  <div className="mt-4 text-sm text-green-200 flex items-center justify-center">
                    <Clock className="mr-2 h-4 w-4" />
                    Real-time monitoring
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Feature Overview */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
              <CardContent className="p-6 text-center">
                <ChartLine className="text-primary text-2xl h-8 w-8 mb-3 mx-auto" />
                <h4 className="font-semibold mb-2">Advanced Analytics</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Comprehensive vulnerability reporting with detailed charts</p>
              </CardContent>
            </Card>
            <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
              <CardContent className="p-6 text-center">
                <Clock className="text-secondary text-2xl h-8 w-8 mb-3 mx-auto" />
                <h4 className="font-semibold mb-2">Real-time Monitoring</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Continuous system activity and integrity monitoring</p>
              </CardContent>
            </Card>
            <Card className="bg-light-card dark:bg-dark-card border border-gray-200 dark:border-dark-border">
              <CardContent className="p-6 text-center">
                <Download className="text-accent text-2xl h-8 w-8 mb-3 mx-auto" />
                <h4 className="font-semibold mb-2">Export Reports</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Export findings to CSV, PDF, and Excel formats</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
