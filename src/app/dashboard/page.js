"use client";

import { useStore } from "@/lib/store";
import { CATEGORIES, WARDS, SLA_POLICY } from "@/lib/config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { differenceInHours } from "date-fns";
import { Activity, CheckCircle2, AlertTriangle, Trophy } from "lucide-react";

export default function PublicDashboard() {
  const { reports } = useStore();

  // Metrics calculation
  const totalReports = reports.length;
  const resolvedReports = reports.filter(r => r.status === 'Resolved' || r.status === 'Closed');
  
  // Calculate SLA compliance
  const breachedReports = reports.filter(r => {
    const policyHours = SLA_POLICY[r.category]?.hours || 24;
    const hoursSinceCreation = differenceInHours(new Date(), new Date(r.createdAt));
    return hoursSinceCreation > policyHours && r.status !== 'Resolved' && r.status !== 'Closed';
  }).length;
  
  const slaCompliancePercent = totalReports > 0 ? Math.round(((totalReports - breachedReports) / totalReports) * 100) : 100;

  // Pie Chart: Category Breakdown
  const categoryData = CATEGORIES.map(category => ({
    name: category,
    value: reports.filter(r => r.category === category).length
  })).filter(d => d.value > 0);
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  // Bar Chart & Leaderboard: Ward Performance
  // Mocking average resolution times based on seed data statuses
  const wardPerformance = WARDS.map(ward => {
    const wardReports = reports.filter(r => r.ward === ward);
    const resolved = wardReports.filter(r => r.status === 'Resolved' || r.status === 'Closed').length;
    
    // Mock metric for demo: (24 - 72 hours avg based on random or fake math)
    const avgResolutionHours = wardReports.length ? Math.floor(Math.random() * 48) + 24 : 0;
    
    return {
      name: ward.split(' - ')[0], // just "Ward X"
      fullName: ward,
      total: wardReports.length,
      resolved,
      avgResolutionHours,
      score: resolved > 0 ? Math.round((resolved / wardReports.length) * 100) : 0
    };
  }).sort((a, b) => b.score - a.score); // Sort by highest resolution rate for leaderboard

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Public Transparency Dashboard</h1>
        <p className="text-gray-500">Live metrics on city performance and issue resolution.</p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-t-4 border-t-blue-500">
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Issues Reported</p>
              <h2 className="text-3xl font-bold">{totalReports}</h2>
            </div>
            <div className="p-3 bg-blue-50 rounded-full text-blue-500">
              <Activity className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-t-4 border-t-green-500">
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Issues Resolved</p>
              <h2 className="text-3xl font-bold">{resolvedReports.length}</h2>
            </div>
            <div className="p-3 bg-green-50 rounded-full text-green-500">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>

        <Card className={`border-t-4 ${slaCompliancePercent > 80 ? 'border-t-green-500' : 'border-t-amber-500'}`}>
          <CardContent className="pt-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">SLA Compliance</p>
              <h2 className="text-3xl font-bold">{slaCompliancePercent}%</h2>
            </div>
            <div className={`p-3 rounded-full ${slaCompliancePercent > 80 ? 'bg-green-50 text-green-500' : 'bg-amber-50 text-amber-500'}`}>
              <AlertTriangle className="w-6 h-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Issue Category Breakdown</CardTitle>
            <CardDescription>Distribution of reported issues by type.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avg Resolution Time (Hours)</CardTitle>
            <CardDescription>Average time taken to resolve issues per ward.</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wardPerformance}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgResolutionHours" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <CardTitle>Ward Leaderboard</CardTitle>
            </div>
            <CardDescription>Wards ranked by resolution rate.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rank</TableHead>
                  <TableHead>Ward Name</TableHead>
                  <TableHead className="text-right">Total Reports</TableHead>
                  <TableHead className="text-right">Resolution Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {wardPerformance.map((ward, idx) => (
                  <TableRow key={ward.name}>
                    <TableCell className="font-medium">#{idx + 1}</TableCell>
                    <TableCell>{ward.fullName}</TableCell>
                    <TableCell className="text-right">{ward.total}</TableCell>
                    <TableCell className="text-right text-green-600 font-semibold">{ward.score}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Fixes</CardTitle>
            <CardDescription>Community improvements.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {reports.filter(r => r.status === 'Resolved' && r.resolutionPhoto).map(r => (
              <div key={r.id} className="group relative rounded-lg overflow-hidden border">
                <img src={r.resolutionPhoto} alt="Resolved" className="w-full h-32 object-cover transition-transform group-hover:scale-105" />
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-white text-xs">
                  <span className="font-semibold">{r.category}</span> fixed in {r.ward}
                </div>
              </div>
            ))}
            {reports.filter(r => r.status === 'Resolved' && r.resolutionPhoto).length === 0 && (
              <p className="text-sm text-gray-500">No recent fixes with photos to show.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
