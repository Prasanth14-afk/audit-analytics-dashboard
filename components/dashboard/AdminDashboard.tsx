"use client";

import { useState } from "react";
import Card, { CardHeader, CardBody, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { Upload, Database, FileText, Download, Settings } from "lucide-react";

export default function AdminDashboard() {
  const [uploadStatus, setUploadStatus] = useState<string>("");

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadStatus(`Uploaded: ${file.name}`);
      // Simulate upload process
      setTimeout(() => {
        setUploadStatus("Processing complete!");
      }, 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Admin & Data Management</h1>
        <p className="text-slate-600 mt-2">
          Upload data, configure settings, and manage the audit analytics platform
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Data Upload</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-sm font-medium text-slate-900 mb-2">
                  Upload CSV Files
                </p>
                <p className="text-xs text-slate-600 mb-4">
                  Drag and drop or click to browse
                </p>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    className="hidden"
                    accept=".csv"
                    onChange={handleFileUpload}
                  />
                  <Button>Choose File</Button>
                </label>
              </div>
              {uploadStatus && (
                <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
                  <p className="text-sm font-medium text-success-700">{uploadStatus}</p>
                </div>
              )}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              <Button variant="secondary" className="w-full justify-start">
                <Database className="w-4 h-4 mr-2" />
                Refresh Data
              </Button>
              <Button variant="secondary" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-2" />
                Run All Tests
              </Button>
              <Button variant="secondary" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Export Full Report
              </Button>
              <Button variant="secondary" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Configure Settings
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Data Dictionary</CardTitle>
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
                    Fields
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Records
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">
                    journal_entries
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    je_id, je_line_id, date, period, amount_dr, amount_cr, account_id,
                    cost_center, doc_text, user_id, source_system, approved_by, posting_time
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    All journal entry transactions with header and line details
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-slate-900">
                    12,847
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">
                    chart_of_accounts
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    account_id, account_name, account_type
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    Master list of GL accounts and their classifications
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-slate-900">
                    450
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">
                    vendors
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    vendor_id, vendor_name, tax_id, country
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    Vendor master data with identification and location
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-slate-900">
                    3,421
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">
                    invoices
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    invoice_id, vendor_id, invoice_date, due_date, amount, paid_date, po_id
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    Purchase invoices with payment tracking and PO linkage
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-slate-900">
                    8,934
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">
                    users
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    user_id, user_name, role
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    System users with role assignments for SoD testing
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center text-slate-900">
                    156
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ETL Rules & Tests Configuration</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="space-y-4">
            {[
              {
                rule: "Balance Check",
                description: "Verify sum of debits equals sum of credits for each JE",
                enabled: true,
              },
              {
                rule: "Duplicate Detection",
                description: "Identify duplicate payments (same vendor, amount, date ±1 day)",
                enabled: true,
              },
              {
                rule: "Late Night Posting",
                description: "Flag JEs posted outside business hours (before 8 AM or after 6 PM)",
                enabled: true,
              },
              {
                rule: "Benford's Law",
                description: "Analyze first digit distribution of transaction amounts",
                enabled: true,
              },
              {
                rule: "Segregation of Duties",
                description: "Alert when user_id matches approved_by",
                enabled: true,
              },
              {
                rule: "Posting Lag Analysis",
                description: "Monitor delay between transaction date and posting time",
                enabled: false,
              },
            ].map((rule, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200"
              >
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900">{rule.rule}</h4>
                  <p className="text-sm text-slate-600 mt-1">{rule.description}</p>
                </div>
                <div className="ml-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={rule.enabled}
                      readOnly
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
