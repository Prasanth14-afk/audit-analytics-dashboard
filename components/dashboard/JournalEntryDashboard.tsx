"use client";

import { useState, useEffect } from "react";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { FileText, AlertCircle, Clock, DollarSign, Search, Filter } from "lucide-react";

interface JournalEntry {
  je_id: string;
  date: string;
  amount_dr: number;
  amount_cr: number;
  account: string;
  user: string;
  source: string;
  flags: string[];
}

export default function JournalEntryDashboard() {
  const [metrics, setMetrics] = useState({
    totalJEs: 0,
    manualJEs: 0,
    flaggedJEs: 0,
    avgAmount: 0,
  });

  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>([]);
  const [filters, setFilters] = useState({
    search: "",
    source: "all",
    flagged: "all",
  });

  useEffect(() => {
    setMetrics({
      totalJEs: 12847,
      manualJEs: 4523,
      flaggedJEs: 892,
      avgAmount: 35723,
    });

    setJournalEntries([
      {
        je_id: "JE-2025-1234",
        date: "2025-11-06 23:45",
        amount_dr: 100000,
        amount_cr: 100000,
        account: "Revenue - Sales",
        user: "jsmith",
        source: "Manual",
        flags: ["Late Night", "Round Number"],
      },
      {
        je_id: "JE-2025-1189",
        date: "2025-11-05 18:30",
        amount_dr: 50000,
        amount_cr: 50000,
        account: "Marketing Expense",
        user: "mjohnson",
        source: "Manual",
        flags: ["SoD Violation", "Round Number"],
      },
      {
        je_id: "JE-2025-1156",
        date: "2025-11-04 22:15",
        amount_dr: 75000,
        amount_cr: 75000,
        account: "Consulting Fees",
        user: "alee",
        source: "Manual",
        flags: ["Late Night", "Rare Account"],
      },
      {
        je_id: "JE-2025-1098",
        date: "2025-11-03 15:30",
        amount_dr: 200000,
        amount_cr: 200000,
        account: "Fixed Assets",
        user: "dchen",
        source: "Manual",
        flags: ["Round Number", "High Value"],
      },
      {
        je_id: "JE-2025-1045",
        date: "2025-11-02 09:45",
        amount_dr: 88888,
        amount_cr: 88888,
        account: "Misc Expense",
        user: "ssmith",
        source: "System",
        flags: ["Benford Anomaly"],
      },
      {
        je_id: "JE-2025-0987",
        date: "2025-11-01 23:55",
        amount_dr: 150000,
        amount_cr: 150000,
        account: "Accrued Expenses",
        user: "mjohnson",
        source: "Manual",
        flags: ["Late Night", "EOY Close", "Round Number"],
      },
      {
        je_id: "JE-2025-0934",
        date: "2025-10-31 20:30",
        amount_dr: 42000,
        amount_cr: 42000,
        account: "Prepaid Assets",
        user: "jsmith",
        source: "Manual",
        flags: ["After Hours"],
      },
      {
        je_id: "JE-2025-0876",
        date: "2025-10-30 14:20",
        amount_dr: 999999,
        amount_cr: 999999,
        account: "Goodwill",
        user: "alee",
        source: "Manual",
        flags: ["High Value", "Round Number", "Benford Anomaly"],
      },
    ]);
  }, []);

  const getFlagBadge = (flag: string) => {
    const variants: Record<string, "danger" | "warning" | "info"> = {
      "Late Night": "danger",
      "Round Number": "warning",
      "SoD Violation": "danger",
      "Rare Account": "warning",
      "High Value": "info",
      "Benford Anomaly": "warning",
      "EOY Close": "warning",
      "After Hours": "warning",
    };
    return (
      <Badge key={flag} variant={variants[flag] || "info"} size="sm">
        {flag}
      </Badge>
    );
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Journal Entry Testing</h1>
        <p className="text-slate-600 mt-2">
          Analyze journal entries, identify patterns, and flag high-risk transactions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Journal Entries"
          value={metrics.totalJEs.toLocaleString()}
          change="Current period"
          changeType="neutral"
          icon={FileText}
          gradient="primary"
        />
        <KPICard
          title="Manual Entries"
          value={metrics.manualJEs.toLocaleString()}
          change={`${((metrics.manualJEs / metrics.totalJEs) * 100).toFixed(1)}% of total`}
          changeType="neutral"
          icon={Clock}
          gradient="accent"
        />
        <KPICard
          title="Flagged for Review"
          value={metrics.flaggedJEs.toLocaleString()}
          change="Require attention"
          changeType="warning"
          icon={AlertCircle}
          gradient="warning"
        />
        <KPICard
          title="Average Amount"
          value={formatCurrency(metrics.avgAmount)}
          change="Per entry"
          changeType="neutral"
          icon={DollarSign}
          gradient="success"
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Journal Entry Filters</CardTitle>
            <Button size="sm">Export Results</Button>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="JE ID, Account, User..."
                  className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Source
              </label>
              <select
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={filters.source}
                onChange={(e) => setFilters({ ...filters, source: e.target.value })}
              >
                <option value="all">All Sources</option>
                <option value="manual">Manual Only</option>
                <option value="system">System Only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Flags
              </label>
              <select
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={filters.flagged}
                onChange={(e) => setFilters({ ...filters, flagged: e.target.value })}
              >
                <option value="all">All Entries</option>
                <option value="flagged">Flagged Only</option>
                <option value="clean">Clean Only</option>
              </select>
            </div>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Flagged Journal Entries</CardTitle>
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
                    Date / Time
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
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Flags
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {journalEntries.map((je) => (
                  <tr key={je.je_id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-primary-600">{je.je_id}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {je.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900">{je.account}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-slate-900">
                      {formatCurrency(je.amount_dr)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                      {je.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge variant={je.source === "Manual" ? "warning" : "info"} size="sm">
                        {je.source}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">{je.flags.map(getFlagBadge)}</div>
                    </td>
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
            <CardTitle>Common Risk Indicators</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {[
                { indicator: "Late Night Postings (after 10 PM)", count: 234 },
                { indicator: "Round Number Amounts ($X,000.00)", count: 567 },
                { indicator: "Weekend Postings", count: 189 },
                { indicator: "High Value (>$100k)", count: 423 },
                { indicator: "Rare Account Usage", count: 156 },
                { indicator: "Benford's Law Deviations", count: 89 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm font-medium text-slate-900">{item.indicator}</span>
                  <span className="text-sm font-bold text-danger-600">{item.count}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Users by Flagged Entries</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {[
                { user: "mjohnson", flags: 45, role: "Accountant" },
                { user: "jsmith", flags: 38, role: "Senior Accountant" },
                { user: "alee", flags: 32, role: "Accountant" },
                { user: "dchen", flags: 28, role: "Staff Accountant" },
                { user: "ssmith", flags: 21, role: "Accountant" },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{item.user}</p>
                    <p className="text-xs text-slate-600">{item.role}</p>
                  </div>
                  <Badge variant="warning">{item.flags} flags</Badge>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
