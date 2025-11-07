"use client";

import { useState, useEffect } from "react";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  FileText,
  DollarSign,
  Users,
  TrendingUp,
  AlertCircle,
  Calendar,
} from "lucide-react";

const COLORS = ["#0ea5e9", "#d946ef", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function Overview() {
  const [kpiData, setKpiData] = useState({
    totalJEs: 0,
    totalAmount: 0,
    suppliers: 0,
    riskScore: 0,
  });

  const [periodTrend, setPeriodTrend] = useState<any[]>([]);
  const [topAccounts, setTopAccounts] = useState<any[]>([]);
  const [businessUnits, setBusinessUnits] = useState<any[]>([]);

  useEffect(() => {
    // Simulate data fetch
    setKpiData({
      totalJEs: 12847,
      totalAmount: 458900000,
      suppliers: 3421,
      riskScore: 72,
    });

    setPeriodTrend([
      { month: "Jan", amount: 38000000, count: 1200 },
      { month: "Feb", amount: 42000000, count: 1350 },
      { month: "Mar", amount: 39000000, count: 1280 },
      { month: "Apr", amount: 45000000, count: 1420 },
      { month: "May", amount: 41000000, count: 1310 },
      { month: "Jun", amount: 48000000, count: 1580 },
      { month: "Jul", amount: 43000000, count: 1390 },
      { month: "Aug", amount: 46000000, count: 1460 },
      { month: "Sep", amount: 44000000, count: 1400 },
      { month: "Oct", amount: 47000000, count: 1520 },
      { month: "Nov", amount: 42000000, count: 1340 },
    ]);

    setTopAccounts([
      { account: "Revenue", value: 156000000 },
      { account: "COGS", value: 89000000 },
      { account: "Operating Exp", value: 67000000 },
      { account: "Payroll", value: 45000000 },
      { account: "Fixed Assets", value: 38000000 },
      { account: "Other", value: 63900000 },
    ]);

    setBusinessUnits([
      { name: "North America", value: 180000000 },
      { name: "Europe", value: 135000000 },
      { name: "Asia Pacific", value: 98000000 },
      { name: "Latin America", value: 45900000 },
    ]);
  }, []);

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
        <h1 className="text-3xl font-bold text-slate-900">Audit Analytics Overview</h1>
        <p className="text-slate-600 mt-2">
          Comprehensive view of journal entries, controls, and risk indicators
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Journal Entries"
          value={kpiData.totalJEs.toLocaleString()}
          change="+12.5% vs last period"
          changeType="positive"
          icon={FileText}
          gradient="primary"
        />
        <KPICard
          title="Total Amount"
          value={formatCurrency(kpiData.totalAmount)}
          change="+8.3% vs last period"
          changeType="positive"
          icon={DollarSign}
          gradient="success"
        />
        <KPICard
          title="Active Suppliers"
          value={kpiData.suppliers.toLocaleString()}
          change="+156 new"
          changeType="neutral"
          icon={Users}
          gradient="accent"
        />
        <KPICard
          title="Risk Score"
          value={kpiData.riskScore}
          change="Medium Risk"
          changeType="warning"
          icon={AlertCircle}
          gradient="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Journal Entry Trend</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={periodTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" tickFormatter={(value) => formatCurrency(value)} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                  formatter={(value: any) => [formatCurrency(value), "Amount"]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#0ea5e9"
                  strokeWidth={3}
                  dot={{ fill: "#0ea5e9", r: 5 }}
                  name="Total Amount"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Accounts by Value</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topAccounts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" tickFormatter={(value) => formatCurrency(value)} />
                <YAxis dataKey="account" type="category" stroke="#64748b" width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                  formatter={(value: any) => [formatCurrency(value), "Amount"]}
                />
                <Bar dataKey="value" fill="#0ea5e9" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Distribution by Business Unit</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={businessUnits}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {businessUnits.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent High-Risk Activities</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {[
                {
                  type: "Late Night Posting",
                  description: "JE-2025-1234 posted at 11:45 PM",
                  severity: "high",
                  date: "Nov 6, 2025",
                },
                {
                  type: "Round Number",
                  description: "Multiple entries with $100,000.00",
                  severity: "medium",
                  date: "Nov 5, 2025",
                },
                {
                  type: "SoD Violation",
                  description: "Same user prepared and approved JE-2025-1189",
                  severity: "high",
                  date: "Nov 4, 2025",
                },
                {
                  type: "Benford Anomaly",
                  description: "Unusual first-digit distribution detected",
                  severity: "medium",
                  date: "Nov 3, 2025",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      item.severity === "high" ? "bg-danger-500" : "bg-warning-500"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-slate-900">{item.type}</p>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{item.description}</p>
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
