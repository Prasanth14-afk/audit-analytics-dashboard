"use client";

import { useState, useEffect } from "react";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
} from "recharts";
import { Brain, TrendingUp, AlertTriangle, Target } from "lucide-react";

interface Anomaly {
  id: string;
  je_id: string;
  date: string;
  amount: number;
  user: string;
  account: string;
  anomaly_score: number;
  method: string;
  reasons: string[];
}

export default function AnomalyDetectionDashboard() {
  const [metrics, setMetrics] = useState({
    totalAnomalies: 0,
    highRisk: 0,
    mediumRisk: 0,
    avgScore: 0,
  });

  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [scatterData, setScatterData] = useState<any[]>([]);

  useEffect(() => {
    setMetrics({
      totalAnomalies: 267,
      highRisk: 89,
      mediumRisk: 123,
      avgScore: 0.72,
    });

    setAnomalies([
      {
        id: "1",
        je_id: "JE-2025-1234",
        date: "2025-11-06",
        amount: 999999,
        user: "alee",
        account: "Goodwill",
        anomaly_score: 0.95,
        method: "Isolation Forest",
        reasons: ["Unusual amount", "Rare account", "Time anomaly"],
      },
      {
        id: "2",
        je_id: "JE-2025-1189",
        date: "2025-11-05",
        amount: 500000,
        user: "mjohnson",
        account: "Revenue - Sales",
        anomaly_score: 0.89,
        method: "Z-Score",
        reasons: ["Statistical outlier", "User pattern deviation"],
      },
      {
        id: "3",
        je_id: "JE-2025-1156",
        date: "2025-11-04",
        amount: 888888,
        user: "jsmith",
        account: "Consulting Fees",
        anomaly_score: 0.87,
        method: "Benford's Law",
        reasons: ["First digit anomaly", "Round number pattern"],
      },
      {
        id: "4",
        je_id: "JE-2025-1098",
        date: "2025-11-03",
        amount: 750000,
        user: "dchen",
        account: "Fixed Assets",
        anomaly_score: 0.82,
        method: "Isolation Forest",
        reasons: ["Amount outlier", "Timing unusual"],
      },
      {
        id: "5",
        je_id: "JE-2025-1045",
        date: "2025-11-02",
        amount: 600000,
        user: "ssmith",
        account: "Accrued Expenses",
        anomaly_score: 0.78,
        method: "Z-Score",
        reasons: ["3.5 standard deviations above mean"],
      },
      {
        id: "6",
        je_id: "JE-2025-0987",
        date: "2025-11-01",
        amount: 555555,
        user: "alee",
        account: "Marketing Expense",
        anomaly_score: 0.75,
        method: "Benford's Law",
        reasons: ["Repeated digit pattern", "Suspicious timing"],
      },
      {
        id: "7",
        je_id: "JE-2025-0934",
        date: "2025-10-31",
        amount: 450000,
        user: "mjohnson",
        account: "Prepaid Assets",
        anomaly_score: 0.71,
        method: "Isolation Forest",
        reasons: ["User behavior anomaly", "EOY timing"],
      },
      {
        id: "8",
        je_id: "JE-2025-0876",
        date: "2025-10-30",
        amount: 333333,
        user: "jsmith",
        account: "Misc Expense",
        anomaly_score: 0.68,
        method: "Z-Score",
        reasons: ["Amount pattern", "Account usage rare"],
      },
    ]);

    // Generate scatter plot data
    const scatter = Array.from({ length: 50 }, (_, i) => ({
      amount: Math.random() * 1000000,
      time: Math.random() * 24,
      score: Math.random(),
      size: Math.random() * 100 + 20,
    }));
    setScatterData(scatter);
  }, []);

  const getRiskLevel = (score: number) => {
    if (score >= 0.8) return { level: "High", variant: "danger" as const };
    if (score >= 0.6) return { level: "Medium", variant: "warning" as const };
    return { level: "Low", variant: "info" as const };
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Anomaly Detection</h1>
        <p className="text-slate-600 mt-2">
          Machine learning-powered detection of unusual patterns and outliers
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Anomalies"
          value={metrics.totalAnomalies}
          change="Last 30 days"
          changeType="neutral"
          icon={Brain}
          gradient="accent"
        />
        <KPICard
          title="High Risk"
          value={metrics.highRisk}
          change="Require immediate review"
          changeType="warning"
          icon={AlertTriangle}
          gradient="danger"
        />
        <KPICard
          title="Medium Risk"
          value={metrics.mediumRisk}
          change="Monitor closely"
          changeType="neutral"
          icon={TrendingUp}
          gradient="warning"
        />
        <KPICard
          title="Avg Anomaly Score"
          value={metrics.avgScore.toFixed(2)}
          change="Out of 1.00"
          changeType="neutral"
          icon={Target}
          gradient="primary"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Anomaly Distribution - Amount vs Time</CardTitle>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 100 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                type="number"
                dataKey="time"
                name="Hour"
                domain={[0, 24]}
                stroke="#64748b"
                label={{ 
                  value: "Time of Day (Hour)", 
                  position: "insideBottom", 
                  offset: -15,
                  style: { fontSize: '14px', fontWeight: '500' }
                }}
              />
              <YAxis
                type="number"
                dataKey="amount"
                name="Amount"
                stroke="#64748b"
                tickFormatter={(value) => formatCurrency(value)}
                width={90}
                label={{ 
                  value: "Transaction Amount", 
                  angle: -90, 
                  position: "insideLeft",
                  offset: -10,
                  style: { fontSize: '14px', fontWeight: '500', textAnchor: 'middle' }
                }}
              />
              <ZAxis type="number" dataKey="size" range={[50, 400]} />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
                formatter={(value: any, name: string) => {
                  if (name === "Amount") return [formatCurrency(value), name];
                  if (name === "Hour") return [`${value}:00`, name];
                  return [value, name];
                }}
              />
              <Scatter name="Anomalies" data={scatterData} fill="#ef4444" />
            </ScatterChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Detected Anomalies</CardTitle>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">
                Filter by Method
              </Button>
              <Button size="sm">Export Report</Button>
            </div>
          </div>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    JE ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Account
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Method
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Risk
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {anomalies.map((anomaly) => {
                  const risk = getRiskLevel(anomaly.anomaly_score);
                  return (
                    <tr key={anomaly.id} className="hover:bg-slate-50 transition-colors cursor-pointer">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-semibold text-primary-600">
                          {anomaly.je_id}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {anomaly.date}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900">{anomaly.account}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-slate-900">
                        {formatCurrency(anomaly.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                        {anomaly.user}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className="text-sm font-bold text-slate-900">
                          {anomaly.anomaly_score.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant="info" size="sm">
                          {anomaly.method}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge variant={risk.variant}>{risk.level}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Detection Methods</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {[
                {
                  method: "Isolation Forest",
                  description: "Identifies isolated data points in multi-dimensional space",
                  detected: 98,
                },
                {
                  method: "Z-Score Analysis",
                  description: "Statistical outliers based on standard deviations",
                  detected: 87,
                },
                {
                  method: "Benford's Law",
                  description: "First-digit distribution analysis",
                  detected: 82,
                },
              ].map((item, index) => (
                <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-slate-900">{item.method}</h4>
                    <Badge variant="info">{item.detected}</Badge>
                  </div>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Anomaly Reason Codes</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-2 gap-3">
              {[
                { reason: "Unusual Amount", count: 89, severity: "high" },
                { reason: "Time Anomaly", count: 67, severity: "medium" },
                { reason: "Rare Account Usage", count: 54, severity: "medium" },
                { reason: "Statistical Outlier", count: 45, severity: "high" },
                { reason: "User Pattern Deviation", count: 38, severity: "medium" },
                { reason: "Round Number Pattern", count: 34, severity: "low" },
                { reason: "First Digit Anomaly", count: 29, severity: "medium" },
                { reason: "Timing Unusual", count: 23, severity: "low" },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg border ${
                    item.severity === "high"
                      ? "bg-danger-50 border-danger-200"
                      : item.severity === "medium"
                      ? "bg-warning-50 border-warning-200"
                      : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-900">{item.reason}</span>
                    <span
                      className={`text-sm font-bold ${
                        item.severity === "high"
                          ? "text-danger-600"
                          : item.severity === "medium"
                          ? "text-warning-600"
                          : "text-slate-600"
                      }`}
                    >
                      {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
