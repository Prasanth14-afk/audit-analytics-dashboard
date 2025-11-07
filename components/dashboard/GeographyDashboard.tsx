"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import KPICard from "@/components/ui/KPICard";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import {
  BarChart,
  Bar,
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  ScatterChart,
  Scatter,
  ZAxis,
} from "recharts";
import { MapPin, Globe, TrendingUp, AlertCircle } from "lucide-react";

// Dynamically import InteractiveGlobe to avoid SSR issues
const InteractiveGlobe = dynamic(() => import("@/components/globe/InteractiveGlobe"), { ssr: false });

const COLORS = ["#0ea5e9", "#d946ef", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#ec4899", "#10b981", "#f97316"];

export default function GeographyDashboard() {
  const [regionalMetrics, setRegionalMetrics] = useState<any[]>([]);
  const [transactionsByCountry, setTransactionsByCountry] = useState<any[]>([]);
  const [riskByRegion, setRiskByRegion] = useState<any[]>([]);
  const [vendorsByLocation, setVendorsByLocation] = useState<any[]>([]);

  useEffect(() => {
    // Regional transaction volumes
    setRegionalMetrics([
      { region: "North America", transactions: 4523, amount: 185000000, risk: "low" },
      { region: "Europe", transactions: 3892, amount: 142000000, risk: "low" },
      { region: "Asia Pacific", transactions: 2156, amount: 98000000, risk: "medium" },
      { region: "Latin America", transactions: 1421, amount: 45000000, risk: "medium" },
      { region: "Middle East", transactions: 855, amount: 28000000, risk: "high" },
    ]);

    // Transactions by country (top 10)
    setTransactionsByCountry([
      { country: "United States", transactions: 3850, amount: 156000000, vendors: 245 },
      { country: "United Kingdom", transactions: 1542, amount: 68000000, vendors: 142 },
      { country: "Germany", transactions: 1289, amount: 52000000, vendors: 98 },
      { country: "China", transactions: 987, amount: 42000000, vendors: 76 },
      { country: "Japan", transactions: 765, amount: 35000000, vendors: 54 },
      { country: "France", transactions: 654, amount: 28000000, vendors: 48 },
      { country: "Canada", transactions: 543, amount: 23000000, vendors: 39 },
      { country: "Australia", transactions: 432, amount: 19000000, vendors: 32 },
      { country: "Brazil", transactions: 398, amount: 16000000, vendors: 28 },
      { country: "India", transactions: 287, amount: 12000000, vendors: 24 },
    ]);

    // Risk distribution by region
    setRiskByRegion([
      { region: "North America", low: 4200, medium: 280, high: 43 },
      { region: "Europe", low: 3600, medium: 250, high: 42 },
      { region: "Asia Pacific", low: 1850, medium: 260, high: 46 },
      { region: "Latin America", low: 1200, medium: 180, high: 41 },
      { region: "Middle East", low: 700, medium: 120, high: 35 },
    ]);

    // Vendor concentration by location
    setVendorsByLocation([
      { location: "New York, US", vendors: 89, amount: 45000000 },
      { location: "London, UK", vendors: 67, amount: 38000000 },
      { location: "Hong Kong", vendors: 54, amount: 28000000 },
      { location: "Frankfurt, DE", vendors: 43, amount: 24000000 },
      { location: "Tokyo, JP", vendors: 39, amount: 21000000 },
      { location: "Singapore", vendors: 35, amount: 18000000 },
      { location: "Toronto, CA", vendors: 28, amount: 15000000 },
      { location: "Sydney, AU", vendors: 24, amount: 12000000 },
      { location: "São Paulo, BR", vendors: 21, amount: 10000000 },
      { location: "Mumbai, IN", vendors: 18, amount: 8000000 },
    ]);
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "#22c55e";
      case "medium":
        return "#f59e0b";
      case "high":
        return "#ef4444";
      default:
        return "#64748b";
    }
  };

  const totalTransactions = regionalMetrics.reduce((sum, item) => sum + item.transactions, 0);
  const totalAmount = regionalMetrics.reduce((sum, item) => sum + item.amount, 0);
  const highRiskRegions = regionalMetrics.filter((r) => r.risk === "high").length;
  const activeCountries = transactionsByCountry.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Geographic Analysis</h1>
        <p className="text-slate-600">
          Global transaction distribution and regional risk assessment
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Transactions"
          value={totalTransactions.toLocaleString()}
          change="+8.2% vs last month"
          changeType="positive"
          icon={Globe}
          gradient="primary"
        />
        <KPICard
          title="Total Amount"
          value={formatCurrency(totalAmount)}
          change="+12.5% vs last month"
          changeType="positive"
          icon={TrendingUp}
          gradient="accent"
        />
        <KPICard
          title="Active Countries"
          value={activeCountries.toString()}
          change="+2 new countries"
          changeType="positive"
          icon={MapPin}
          gradient="success"
        />
        <KPICard
          title="High Risk Regions"
          value={highRiskRegions.toString()}
          change="-1 region improved"
          changeType="positive"
          icon={AlertCircle}
          gradient="danger"
        />
      </div>

      {/* Regional Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction Volume by Region</CardTitle>
        </CardHeader>
        <CardBody>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={regionalMetrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" angle={-15} textAnchor="end" height={80} />
              <YAxis yAxisId="left" orientation="left" stroke="#0ea5e9" />
              <YAxis yAxisId="right" orientation="right" stroke="#d946ef" />
              <Tooltip formatter={(value: any) => value.toLocaleString()} />
              <Legend />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="amount"
                fill="#d946ef"
                fillOpacity={0.3}
                stroke="#d946ef"
                name="Amount (USD)"
              />
              <Bar yAxisId="left" dataKey="transactions" fill="#0ea5e9" name="Transactions">
                {regionalMetrics.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getRiskColor(entry.risk)} />
                ))}
              </Bar>
            </ComposedChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Countries */}
        <Card>
          <CardHeader>
            <CardTitle>Top 10 Countries by Transaction Volume</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={transactionsByCountry} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="country" type="category" width={120} />
                <Tooltip formatter={(value: any) => value.toLocaleString()} />
                <Legend />
                <Bar dataKey="transactions" fill="#0ea5e9" name="Transactions" />
                <Bar dataKey="vendors" fill="#22c55e" name="Vendors" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Regional Risk Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Risk Distribution by Region</CardTitle>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={450}>
              <BarChart data={riskByRegion}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="region" 
                  angle={-35} 
                  textAnchor="end" 
                  height={120} 
                  interval={0}
                  style={{ fontSize: '12px' }}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="low" stackId="a" fill="#22c55e" name="Low Risk" />
                <Bar dataKey="medium" stackId="a" fill="#f59e0b" name="Medium Risk" />
                <Bar dataKey="high" stackId="a" fill="#ef4444" name="High Risk" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* 3D Globe Visualization with Vendor Data */}
      <Card>
        <CardHeader>
          <CardTitle>3D Global Transaction Distribution</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="rounded-lg overflow-hidden">
            <InteractiveGlobe />
          </div>
          <div className="mt-4 text-center bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-700 font-medium">
              Interactive 3D Earth model with vendor location markers
            </p>
            <p className="text-xs text-slate-500 mt-1">
              🖱️ Drag to rotate • 🔍 Scroll to zoom • 💡 Hover over markers for details
            </p>
          </div>
          
          {/* Vendor Locations Below Globe */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Major Vendor Locations</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {vendorsByLocation.map((city, index) => (
                <button
                  key={index}
                  className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-4 border border-slate-200 hover:shadow-lg hover:scale-105 transition-all cursor-pointer text-left"
                  onClick={() => alert(`${city.location}\nVendors: ${city.vendors}\nAmount: ${formatCurrency(city.amount)}`)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-5 h-5 rounded-full shadow-md flex items-center justify-center text-white text-xs font-bold" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    >
                      {index + 1}
                    </div>
                    <MapPin className="w-4 h-4 text-slate-500" />
                  </div>
                  <p className="text-sm font-bold text-slate-900 mb-1">{city.location}</p>
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-600">Vendors:</span>
                      <span className="text-xs font-semibold text-primary-600">{city.vendors}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-600">Amount:</span>
                      <span className="text-xs font-semibold text-accent-600">{formatCurrency(city.amount)}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Regional Summary Statistics */}
          <div className="mt-6 bg-slate-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Regional Distribution Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {regionalMetrics.map((region, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-lg border border-slate-200">
                  <div 
                    className="w-8 h-8 rounded-full mx-auto mb-2"
                    style={{ backgroundColor: getRiskColor(region.risk) }}
                  />
                  <p className="text-xs font-semibold text-slate-900 mb-2">{region.region}</p>
                  <p className="text-lg font-bold text-slate-900">{region.transactions.toLocaleString()}</p>
                  <p className="text-xs text-slate-600">Transactions</p>
                  <p className="text-sm font-semibold text-slate-900 mt-2">{formatCurrency(region.amount)}</p>
                  <div className="mt-2">
                    <Badge
                      variant={
                        region.risk === "low"
                          ? "success"
                          : region.risk === "medium"
                          ? "warning"
                          : "danger"
                      }
                      size="sm"
                    >
                      {region.risk.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Regional Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>Regional Transaction Details</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                    Region
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    Transactions
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    Amount
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    Avg Transaction
                  </th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700">
                    Risk Level
                  </th>
                </tr>
              </thead>
              <tbody>
                {regionalMetrics.map((region, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm text-slate-900">{region.region}</td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {region.transactions.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {formatCurrency(region.amount)}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {formatCurrency(region.amount / region.transactions)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge
                        variant={
                          region.risk === "low"
                            ? "success"
                            : region.risk === "medium"
                            ? "warning"
                            : "danger"
                        }
                      >
                        {region.risk.toUpperCase()}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Country Transaction Details */}
      <Card>
        <CardHeader>
          <CardTitle>Top Countries - Detailed View</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">
                    Country
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    Transactions
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    Amount
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    Vendors
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-slate-700">
                    % of Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactionsByCountry.map((country, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-sm font-medium text-slate-900">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary-600" />
                        {country.country}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {country.transactions.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {formatCurrency(country.amount)}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {country.vendors}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-slate-900">
                      {((country.transactions / totalTransactions) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
