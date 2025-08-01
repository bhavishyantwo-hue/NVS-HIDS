import type { ScanResult, SystemEvent } from "@shared/schema";

export const mockVulnerabilities = [
  {
    cveId: "CVE-2023-1234",
    severity: "Critical",
    port: 22,
    service: "SSH",
    publishedDate: "2023-03-15",
    description: "Buffer overflow in SSH service allowing remote code execution",
    cvssScore: 9.8
  },
  {
    cveId: "CVE-2023-5678",
    severity: "Medium",
    port: 80,
    service: "HTTP",
    publishedDate: "2023-04-02",
    description: "Cross-site scripting vulnerability in web application",
    cvssScore: 6.1
  },
  {
    cveId: "CVE-2023-9012",
    severity: "High",
    port: 443,
    service: "HTTPS",
    publishedDate: "2023-04-10",
    description: "SSL/TLS certificate validation bypass vulnerability",
    cvssScore: 7.5
  },
  {
    cveId: "CVE-2023-3456",
    severity: "Low",
    port: 21,
    service: "FTP",
    publishedDate: "2023-02-20",
    description: "Information disclosure through FTP banner",
    cvssScore: 3.3
  },
  {
    cveId: "CVE-2023-7890",
    severity: "High",
    port: 3389,
    service: "RDP",
    publishedDate: "2023-05-01",
    description: "Remote Desktop Protocol authentication bypass",
    cvssScore: 8.1
  }
];

export const mockScanData = {
  ping: {
    hostDiscovery: [
      { ip: "192.168.1.1", status: "up", responseTime: "2ms", hostname: "router.local" },
      { ip: "192.168.1.10", status: "up", responseTime: "5ms", hostname: "workstation-01" },
      { ip: "192.168.1.15", status: "up", responseTime: "3ms", hostname: "server-db" },
      { ip: "192.168.1.20", status: "down", responseTime: "N/A", hostname: "N/A" }
    ],
    networkMapping: {
      totalHosts: 254,
      activeHosts: 12,
      inactiveHosts: 242,
      subnetMask: "255.255.255.0",
      networkRange: "192.168.1.0/24"
    },
    reachabilityCheck: {
      successRate: 95.2,
      averageLatency: "3.2ms",
      packetLoss: 4.8,
      jitter: "0.5ms"
    }
  },
  port: {
    openPorts: [
      { port: 22, service: "SSH", version: "OpenSSH 8.9", state: "open", protocol: "TCP" },
      { port: 80, service: "HTTP", version: "Apache 2.4.52", state: "open", protocol: "TCP" },
      { port: 443, service: "HTTPS", version: "Apache 2.4.52", state: "open", protocol: "TCP" },
      { port: 21, service: "FTP", version: "vsftpd 3.0.3", state: "filtered", protocol: "TCP" },
      { port: 3389, service: "RDP", version: "Microsoft Terminal Services", state: "open", protocol: "TCP" }
    ],
    firewallDetection: {
      status: "detected",
      type: "Stateful Firewall",
      filteredPorts: 15,
      stealthedPorts: 5
    },
    osFingerprint: {
      os: "Linux Ubuntu 22.04 LTS",
      confidence: 92,
      details: "Kernel 5.15.0, uptime 14 days"
    },
    networkTopology: {
      hops: 3,
      gateway: "192.168.1.1",
      route: ["192.168.1.100", "10.0.0.1", "192.168.1.15"]
    }
  },
  service: {
    services: [
      { 
        port: 22, 
        service: "SSH", 
        product: "OpenSSH", 
        version: "8.9p1",
        extraInfo: "Ubuntu-3ubuntu0.1",
        cpe: "cpe:/a:openbsd:openssh:8.9p1",
        confidence: 10
      },
      { 
        port: 80, 
        service: "HTTP", 
        product: "Apache httpd", 
        version: "2.4.52",
        extraInfo: "(Ubuntu)",
        cpe: "cpe:/a:apache:http_server:2.4.52",
        confidence: 10
      },
      { 
        port: 443, 
        service: "HTTPS", 
        product: "Apache httpd", 
        version: "2.4.52",
        extraInfo: "SSL/TLS enabled",
        cpe: "cpe:/a:apache:http_server:2.4.52",
        confidence: 10
      }
    ],
    sslInfo: {
      cipher: "TLS_AES_256_GCM_SHA384",
      protocol: "TLSv1.3",
      certificate: "Valid until 2024-12-31",
      issuer: "Let's Encrypt Authority"
    }
  },
  os: {
    detection: {
      os: "Linux Ubuntu",
      version: "22.04.3 LTS (Jammy Jellyfish)",
      kernel: "5.15.0-88-generic",
      architecture: "x86_64",
      confidence: 95,
      fingerprint: "Linux 5.15 - 6.0"
    },
    details: {
      uptime: "14 days, 6 hours, 32 minutes",
      lastBoot: "2024-01-15 08:30:22",
      timezone: "UTC+0",
      hostname: "ubuntu-server-01"
    },
    tcpSequence: {
      class: "Random positive increments",
      values: "7B4A2C8D 7B4A2C8E 7B4A2C8F"
    }
  },
  comprehensive: {
    summary: {
      totalPorts: 65535,
      openPorts: 5,
      closedPorts: 65525,
      filteredPorts: 5,
      vulnerabilities: 5,
      riskScore: 7.2
    },
    hostDiscovery: {
      method: "TCP SYN + ICMP + UDP",
      hostsFound: 12,
      scanTime: "45 seconds"
    },
    latency: {
      min: "1.2ms",
      max: "8.7ms",
      average: "3.4ms",
      standardDeviation: "1.8ms"
    }
  }
};

export const mockScanResults: Partial<ScanResult>[] = [
  {
    targetIp: "192.168.1.0/24",
    scanType: "Quick Scan",
    status: "completed",
    vulnerabilities: mockVulnerabilities,
    openPorts: [22, 80, 443, 21, 3389],
    scanDuration: 45,
  },
  {
    targetIp: "10.0.0.1",
    scanType: "Comprehensive Scan",
    status: "completed",
    vulnerabilities: mockVulnerabilities.slice(0, 2),
    openPorts: [22, 80, 443],
    scanDuration: 120,
  },
  {
    targetIp: "203.0.113.0/24",
    scanType: "Port Scan",
    status: "completed",
    vulnerabilities: mockVulnerabilities.slice(0, 1),
    openPorts: [80, 443],
    scanDuration: 30,
  }
];

export const mockSystemEvents: Partial<SystemEvent>[] = [
  {
    eventType: "process_monitor",
    severity: "info",
    description: "High CPU usage detected",
    details: { cpu: 45, memory: "8.2GB", networkIO: "125MB/s" }
  },
  {
    eventType: "file_integrity",
    severity: "warning",
    description: "File modification detected",
    details: { file: "/var/log/auth.log", action: "modified", checksum: "abc123" }
  },
  {
    eventType: "security_alert",
    severity: "critical",
    description: "Failed SSH attempts",
    details: { attempts: 3, source: "192.168.1.100", service: "ssh" }
  },
  {
    eventType: "log_analysis",
    severity: "warning",
    description: "Unusual process detected",
    details: { pid: 12345, process: "suspicious.exe", cpu: 85 }
  }
];

export const chartData = {
  vulnerabilities: {
    labels: ["Critical", "High", "Medium", "Low"],
    data: [1, 2, 1, 1],
    backgroundColor: ["hsl(0, 72%, 51%)", "hsl(25, 95%, 53%)", "hsl(43, 96%, 56%)", "hsl(160, 81%, 44%)"]
  },
  ports: {
    labels: ["SSH (22)", "HTTP (80)", "HTTPS (443)", "FTP (21)", "RDP (3389)"],
    data: [8, 12, 15, 3, 6],
    backgroundColor: ["hsl(217, 91%, 60%)", "hsl(160, 81%, 44%)", "hsl(43, 96%, 56%)", "hsl(25, 95%, 53%)", "hsl(300, 60%, 55%)"]
  }
};
