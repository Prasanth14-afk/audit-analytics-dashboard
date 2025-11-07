"use client";

import { useState, useEffect } from "react";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { CheckCircle, XCircle, AlertTriangle, Database } from "lucide-react";

const COLORS = ["#22c55e", "#ef4444", "#f59e0b", "#64748b"];

export default function DataQualityDashboard() {
  const [metrics, setMetrics] = useState({
    completeness: 0,
    accuracy: 0,
    timeliness: 0,
    totalIssues: 0,
  });

  const [issuesByType, setIssuesByType] = useState<any[]>([]);
  const [issuesByTable, setIssuesByTable] = useState<any[]>([]);
  const [recentIssues, setRecentIssues] = useState<any[]>([]);

  useEffect(() => {
    setMetrics({
      completeness: 94.2,
      accuracy: 97.8,
      timeliness: 89.3,
      totalIssues: 487,
    });

    setIssuesByType([
      { type: "Null Values", count: 156, severity: "medium" },
      { type: "Type Mismatches", count: 89, severity: "high" },
      { type: "Out of Range", count: 67, severity: "medium" },
      { type: "Orphan Keys", count: 45, severity: "high" },
      { type: "Duplicates", count: 78, severity: "low" },
      { type: "Format Errors", count: 52, severity: "medium" },
    ]);

    setIssuesByTable([
      { table: "journal_entries", issues: 189 },
      { table: "invoices", issues: 142 },
      { table: "vendors", issues: 98 },
      { table: "users", issues: 58 },
    ]);

    setRecentIssues([
      {
        id: 1,
        table: "journal_entries",
        field: "approved_by",
        issue: "Null value in required field",
        count: 23,
        severity: "high",
      },
      {
        id: 2,
        table: "invoices",
        field: "due_date",
        issue: "Date before invoice_date",
        count: 15,
        severity: "high",
      },
      {
        id: 3,
        table: "vendors",
        field: "tax_id",
        issue: "Invalid format",
        count: 34,
        severity: "medium",
      },
      {
        id: 4,
        table: "journal_entries",
        field: "amount_dr",
        issue: "Negative value in debit column",
        count: 8,
        severity: "high",
      },
      {
        id: 5,
        table: "invoices",
        field: "vendor_id",
        issue: "Orphan foreign key",
        count: 19,
        severity: "high",
      },
    ]);
  }, []);

  const getSeverityBadge = (severity: string) => {
    const variants: Record<string, "danger" | "warning" | "info"> = {
      high: "danger",
      medium: "warning",
      low: "info",
    };
    return <Badge variant={variants[severity]}>{severity.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Data Quality Dashboard</h1>
        <p className="text-slate-600 mt-2">
          Monitor data completeness, accuracy, and consistency across all audit data sources
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Completeness Score"
          value={`${metrics.completeness}%`}
          change="Target: 95%"
          changeType="warning"
          icon={CheckCircle}
          gradient="success"
        />
        <KPICard
          title="Accuracy Score"
          value={`${metrics.accuracy}%`}
          change="Above target"
          changeType="positive"
          icon={Database}
          gradient="primary"
        />
        <KPICard
          title="Timeliness Score"
          value={`${metrics.timeliness}%`}
          change="Below target"
          changeType="warning"
          icon={AlertTriangle}
          gradient="warning"
        />
        <KPICard
          title="Total Issues"
          value={metrics.totalIssues}
          change="-23 since last check"
          changeType="positive"
          icon={XCircle}
          gradient="danger"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Issues by Type</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={issuesByType}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="type" stroke="#64748b" angle={-45} textAnchor="end" height={100} />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="count" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Issues by Table</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={issuesByTable}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ table, percent }) =>
                    `${table}: ${((percent || 0) * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="issues"
                >
                  {issuesByTable.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Data Quality Issues</CardTitle>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Table
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Field
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Issue
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Count
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Severity
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {recentIssues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                      {issue.table}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {issue.field}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{issue.issue}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">
                      {issue.count}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{getSeverityBadge(issue.severity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Data Quality Tests Summary</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { test: "Null Value Check", passed: 12643, failed: 156, status: "warning" },
              { test: "Data Type Validation", passed: 12710, failed: 89, status: "warning" },
              { test: "Range Validation", passed: 12732, failed: 67, status: "success" },
              { test: "Foreign Key Integrity", passed: 12754, failed: 45, status: "warning" },
              { test: "Duplicate Detection", passed: 12721, failed: 78, status: "success" },
              { test: "Format Validation", passed: 12747, failed: 52, status: "success" },
            ].map((test, index) => (
              <div
                key={index}
                className="p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-slate-900">{test.test}</span>
                  <Badge variant={test.status as any}>
                    {test.status === "success" ? "PASS" : "REVIEW"}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-success-600">
                    Passed: {test.passed.toLocaleString()}
                  </span>
                  <span className="text-danger-600">
                    Failed: {test.failed.toLocaleString()}
                  </span>
                </div>
                <div className="mt-2 bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-success-500 h-2 rounded-full"
                    style={{
                      width: `${(test.passed / (test.passed + test.failed)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
