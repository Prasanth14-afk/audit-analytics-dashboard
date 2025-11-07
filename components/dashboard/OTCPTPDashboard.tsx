"use client";

import { useState, useEffect } from "react";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { DollarSign, TrendingUp, Users, Clock } from "lucide-react";

export default function OTCPTPDashboard() {
  const [otcMetrics, setOtcMetrics] = useState({
    dso: 0,
    totalAR: 0,
    overdueInvoices: 0,
    collectionRate: 0,
  });

  const [ptpMetrics, setPtpMetrics] = useState({
    dpo: 0,
    totalAP: 0,
    earlyPayments: 0,
    vendorCount: 0,
  });

  const [dsoTrend, setDsoTrend] = useState<any[]>([]);
  const [dpoTrend, setDpoTrend] = useState<any[]>([]);
  const [topVendors, setTopVendors] = useState<any[]>([]);
  const [duplicateInvoices, setDuplicateInvoices] = useState<any[]>([]);

  useEffect(() => {
    setOtcMetrics({
      dso: 42,
      totalAR: 156000000,
      overdueInvoices: 234,
      collectionRate: 94.5,
    });

    setPtpMetrics({
      dpo: 38,
      totalAP: 89000000,
      earlyPayments: 567,
      vendorCount: 3421,
    });

    setDsoTrend([
      { month: "Jul", dso: 45, target: 40 },
      { month: "Aug", dso: 43, target: 40 },
      { month: "Sep", dso: 44, target: 40 },
      { month: "Oct", dso: 41, target: 40 },
      { month: "Nov", dso: 42, target: 40 },
    ]);

    setDpoTrend([
      { month: "Jul", dpo: 35, target: 35 },
      { month: "Aug", dpo: 37, target: 35 },
      { month: "Sep", dpo: 36, target: 35 },
      { month: "Oct", dpo: 39, target: 35 },
      { month: "Nov", dpo: 38, target: 35 },
    ]);

    setTopVendors([
      { vendor: "Tech Solutions Inc", spend: 12500000, invoices: 156 },
      { vendor: "Global Logistics Ltd", spend: 8900000, invoices: 234 },
      { vendor: "Office Supplies Co", spend: 4500000, invoices: 567 },
      { vendor: "Consulting Partners", spend: 6700000, invoices: 89 },
      { vendor: "Equipment Rental LLC", spend: 3200000, invoices: 123 },
    ]);

    setDuplicateInvoices([
      {
        id: 1,
        invoice1: "INV-2025-5678",
        invoice2: "INV-2025-5689",
        vendor: "Tech Solutions Inc",
        amount: 50000,
        date: "2025-11-05",
        status: "Under Review",
      },
      {
        id: 2,
        invoice1: "INV-2025-4321",
        invoice2: "INV-2025-4329",
        vendor: "Global Logistics Ltd",
        amount: 35000,
        date: "2025-11-04",
        status: "Confirmed Duplicate",
      },
      {
        id: 3,
        invoice1: "INV-2025-3456",
        invoice2: "INV-2025-3467",
        vendor: "Office Supplies Co",
        amount: 12000,
        date: "2025-11-03",
        status: "Under Review",
      },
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
        <h1 className="text-3xl font-bold text-slate-900">Order-to-Cash / Procure-to-Pay</h1>
        <p className="text-slate-600 mt-2">
          Analyze cash flow cycles, vendor relationships, and payment patterns
        </p>
      </div>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4">Order-to-Cash (OTC)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Days Sales Outstanding"
            value={`${otcMetrics.dso} days`}
            change="Target: 40 days"
            changeType="warning"
            icon={Clock}
            gradient="warning"
          />
          <KPICard
            title="Total A/R"
            value={formatCurrency(otcMetrics.totalAR)}
            change="+5.2% vs last month"
            changeType="positive"
            icon={DollarSign}
            gradient="success"
          />
          <KPICard
            title="Overdue Invoices"
            value={otcMetrics.overdueInvoices}
            change="Require follow-up"
            changeType="warning"
            icon={TrendingUp}
            gradient="danger"
          />
          <KPICard
            title="Collection Rate"
            value={`${otcMetrics.collectionRate}%`}
            change="Above target"
            changeType="positive"
            icon={TrendingUp}
            gradient="primary"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>DSO Trend Analysis</CardTitle>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dsoTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="dso"
                stroke="#0ea5e9"
                strokeWidth={3}
                dot={{ fill: "#0ea5e9", r: 5 }}
                name="Actual DSO"
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#22c55e"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Target"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-4 mt-8">Procure-to-Pay (PTP)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Days Payable Outstanding"
            value={`${ptpMetrics.dpo} days`}
            change="Target: 35 days"
            changeType="neutral"
            icon={Clock}
            gradient="primary"
          />
          <KPICard
            title="Total A/P"
            value={formatCurrency(ptpMetrics.totalAP)}
            change="+3.1% vs last month"
            changeType="neutral"
            icon={DollarSign}
            gradient="accent"
          />
          <KPICard
            title="Early Payments"
            value={ptpMetrics.earlyPayments}
            change="Potential savings missed"
            changeType="warning"
            icon={TrendingUp}
            gradient="warning"
          />
          <KPICard
            title="Active Vendors"
            value={ptpMetrics.vendorCount}
            change="Total suppliers"
            changeType="neutral"
            icon={Users}
            gradient="success"
          />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>DPO Trend Analysis</CardTitle>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dpoTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="dpo"
                stroke="#d946ef"
                strokeWidth={3}
                dot={{ fill: "#d946ef", r: 5 }}
                name="Actual DPO"
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#22c55e"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Target"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Vendors by Spend</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {topVendors.map((vendor, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{vendor.vendor}</p>
                    <p className="text-sm text-slate-600">{vendor.invoices} invoices</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">{formatCurrency(vendor.spend)}</p>
                    <p className="text-xs text-slate-600">
                      {((vendor.spend / 35900000) * 100).toFixed(1)}% of total
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Potential Duplicate Invoices</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              {duplicateInvoices.map((dup) => (
                <div
                  key={dup.id}
                  className="p-4 bg-warning-50 border border-warning-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {dup.invoice1} & {dup.invoice2}
                      </p>
                      <p className="text-sm text-slate-600">{dup.vendor}</p>
                    </div>
                    <Badge
                      variant={
                        dup.status === "Confirmed Duplicate" ? "danger" : "warning"
                      }
                      size="sm"
                    >
                      {dup.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">{dup.date}</span>
                    <span className="font-bold text-slate-900">
                      {formatCurrency(dup.amount)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Pattern Analysis</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                pattern: "Early Payments (<30 days)",
                count: 567,
                amount: 12500000,
                impact: "Potential discount opportunities",
              },
              {
                pattern: "On-Time Payments (30-35 days)",
                count: 2187,
                amount: 58900000,
                impact: "Optimal cash flow management",
              },
              {
                pattern: "Late Payments (>35 days)",
                count: 667,
                amount: 17600000,
                impact: "Risk of vendor relationship damage",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <h4 className="font-semibold text-slate-900 mb-2">{item.pattern}</h4>
                <div className="space-y-1 mb-3">
                  <p className="text-sm text-slate-600">
                    Count: <span className="font-semibold text-slate-900">{item.count}</span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Amount:{" "}
                    <span className="font-semibold text-slate-900">
                      {formatCurrency(item.amount)}
                    </span>
                  </p>
                </div>
                <p className="text-xs text-slate-600 italic">{item.impact}</p>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
