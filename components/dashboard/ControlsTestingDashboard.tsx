"use client";

import { useState, useEffect } from "react";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Shield, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

export default function ControlsTestingDashboard() {
  const [metrics, setMetrics] = useState({
    totalTests: 0,
    passed: 0,
    failed: 0,
    passRate: 0,
  });

  const [controlResults, setControlResults] = useState<any[]>([]);
  const [controlTrend, setControlTrend] = useState<any[]>([]);

  useEffect(() => {
    setMetrics({
      totalTests: 15,
      passed: 11,
      failed: 4,
      passRate: 73.3,
    });

    setControlResults([
      {
        id: 1,
        control: "Segregation of Duties",
        description: "Preparer and approver must be different users",
        tested: 12847,
        passed: 12689,
        failed: 158,
        status: "fail",
        evidence: "158 JEs with same prep/approval user",
      },
      {
        id: 2,
        control: "3-Way Match",
        description: "PO, receipt, and invoice must match",
        tested: 3421,
        passed: 3398,
        failed: 23,
        status: "pass",
        evidence: "23 invoices without matching PO/receipt",
      },
      {
        id: 3,
        control: "Business Hours Posting",
        description: "JEs should be posted during business hours (8 AM - 6 PM)",
        tested: 12847,
        passed: 12456,
        failed: 391,
        status: "fail",
        evidence: "391 JEs posted outside business hours",
      },
      {
        id: 4,
        control: "Weekend Posting Review",
        description: "Weekend postings require additional approval",
        tested: 567,
        passed: 545,
        failed: 22,
        status: "pass",
        evidence: "22 weekend postings lack additional approval",
      },
      {
        id: 5,
        control: "EOY Posting Spike",
        description: "Unusual volume at period end requires review",
        tested: 1,
        passed: 0,
        failed: 1,
        status: "fail",
        evidence: "45% increase in last 3 days of period",
      },
      {
        id: 6,
        control: "Manual JE Review",
        description: "All manual JEs require manager approval",
        tested: 4523,
        passed: 4498,
        failed: 25,
        status: "pass",
        evidence: "25 manual JEs lack manager approval",
      },
      {
        id: 7,
        control: "Amount Threshold Authorization",
        description: "JEs over $100k require CFO approval",
        tested: 892,
        passed: 889,
        failed: 3,
        status: "pass",
        evidence: "3 high-value JEs lack CFO approval",
      },
      {
        id: 8,
        control: "Account Reconciliation",
        description: "Critical accounts reconciled monthly",
        tested: 45,
        passed: 45,
        failed: 0,
        status: "pass",
        evidence: "All reconciliations completed on time",
      },
      {
        id: 9,
        control: "Duplicate Payment Check",
        description: "No duplicate vendor payments within 30 days",
        tested: 3421,
        passed: 3387,
        failed: 34,
        status: "fail",
        evidence: "34 potential duplicate payments identified",
      },
      {
        id: 10,
        control: "Vendor Master Data",
        description: "All vendors have complete tax and banking info",
        tested: 3421,
        passed: 3398,
        failed: 23,
        status: "pass",
        evidence: "23 vendors with incomplete information",
      },
    ]);

    setControlTrend([
      { month: "Jul", passRate: 68 },
      { month: "Aug", passRate: 71 },
      { month: "Sep", passRate: 69 },
      { month: "Oct", passRate: 73 },
      { month: "Nov", passRate: 73 },
    ]);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Controls Testing Dashboard</h1>
        <p className="text-slate-600 mt-2">
          Monitor internal controls, segregation of duties, and compliance testing
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Controls"
          value={metrics.totalTests}
          change="Active tests"
          changeType="neutral"
          icon={Shield}
          gradient="primary"
        />
        <KPICard
          title="Tests Passed"
          value={metrics.passed}
          change={`${metrics.passRate.toFixed(1)}% pass rate`}
          changeType="warning"
          icon={CheckCircle}
          gradient="success"
        />
        <KPICard
          title="Tests Failed"
          value={metrics.failed}
          change="Require attention"
          changeType="warning"
          icon={XCircle}
          gradient="danger"
        />
        <KPICard
          title="Overall Status"
          value={metrics.passRate >= 80 ? "GOOD" : "REVIEW"}
          change={`Target: 80%`}
          changeType="warning"
          icon={AlertTriangle}
          gradient="warning"
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Controls Pass Rate Trend</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={controlTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                  formatter={(value: any) => [`${value}%`, "Pass Rate"]}
                />
                <Bar dataKey="passRate" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Control Test Results</CardTitle>
        </CardHeader>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Control
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Tested
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Passed
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Failed
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Evidence
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {controlResults.map((control) => (
                  <tr key={control.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                      {control.control}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs">
                      {control.description}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-slate-900">
                      {control.tested.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-success-600 font-semibold">
                      {control.passed.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-danger-600 font-semibold">
                      {control.failed.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant={control.status === "pass" ? "success" : "danger"}>
                        {control.status.toUpperCase()}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{control.evidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Critical Control Failures</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {controlResults
                .filter((c) => c.status === "fail")
                .map((control) => (
                  <div
                    key={control.id}
                    className="p-4 bg-danger-50 border border-danger-200 rounded-lg"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">{control.control}</h4>
                      <Badge variant="danger">{control.failed} FAILS</Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{control.description}</p>
                    <p className="text-sm text-danger-700 font-medium">{control.evidence}</p>
                  </div>
                ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recommended Actions</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {[
                {
                  priority: "High",
                  action: "Review and remediate SoD violations",
                  impact: "158 journal entries affected",
                },
                {
                  priority: "High",
                  action: "Implement automated controls for business hours posting",
                  impact: "391 entries require review",
                },
                {
                  priority: "Medium",
                  action: "Investigate EOY posting spike",
                  impact: "Potential period-end manipulation",
                },
                {
                  priority: "Medium",
                  action: "Review duplicate payment procedures",
                  impact: "34 potential duplicates identified",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant={item.priority === "High" ? "danger" : "warning"}
                      size="sm"
                    >
                      {item.priority}
                    </Badge>
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-1">{item.action}</h4>
                  <p className="text-sm text-slate-600">{item.impact}</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
