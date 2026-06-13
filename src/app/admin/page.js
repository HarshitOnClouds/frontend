"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { CATEGORIES, WARDS, DEPARTMENTS, SLA_POLICY } from "@/lib/config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { differenceInHours } from "date-fns";
import { AlertTriangle, Eye, EyeOff, ShieldAlert } from "lucide-react";

export default function AdminDashboard() {
  const { reports, updateReportStatus, assignReport, markAsFalse } = useStore();
  
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterWard, setFilterWard] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [showMaskedData, setShowMaskedData] = useState({});
  const [selectedReport, setSelectedReport] = useState(null);
  const [actionDialog, setActionDialog] = useState(null); // 'status', 'false'
  
  // Dialog state
  const [newStatus, setNewStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [falseReason, setFalseReason] = useState("");

  const checkSLABreach = (report) => {
    if (report.status === 'Closed' || report.status === 'Resolved') return false;
    const policyHours = SLA_POLICY[report.category]?.hours || 24;
    const hoursSinceCreation = differenceInHours(new Date(), new Date(report.createdAt));
    return hoursSinceCreation > policyHours;
  };

  const filteredReports = reports.filter(r => {
    if (filterCategory !== "All" && r.category !== filterCategory) return false;
    if (filterWard !== "All" && r.ward !== filterWard) return false;
    if (filterStatus !== "All" && r.status !== filterStatus) return false;
    return true;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Submitted': return 'bg-gray-100 text-gray-800';
      case 'Acknowledged': return 'bg-blue-100 text-blue-800';
      case 'In Progress': return 'bg-purple-100 text-purple-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      case 'Closed': return 'bg-slate-800 text-slate-100';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const toggleMask = (id) => {
    setShowMaskedData(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleUpdateStatus = () => {
    if (actionDialog === 'status' && selectedReport) {
      updateReportStatus(selectedReport.id, newStatus, adminNotes);
      setActionDialog(null);
      setSelectedReport(null);
      setNewStatus("");
      setAdminNotes("");
    } else if (actionDialog === 'false' && selectedReport) {
      markAsFalse(selectedReport.id, falseReason);
      setActionDialog(null);
      setSelectedReport(null);
      setFalseReason("");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-500">Manage, assign, and resolve citizen reports.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="space-y-1">
          <label className="text-sm font-medium">Category</label>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger><SelectValue placeholder="All Categories" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Categories</SelectItem>
              {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Ward</label>
          <Select value={filterWard} onValueChange={setFilterWard}>
            <SelectTrigger><SelectValue placeholder="All Wards" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Wards</SelectItem>
              {WARDS.map(w => <SelectItem key={w} value={w}>{w}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Status</label>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger><SelectValue placeholder="All Statuses" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="Submitted">Submitted</SelectItem>
              <SelectItem value="Acknowledged">Acknowledged</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Resolved">Resolved</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID & Citizen</TableHead>
                <TableHead>Category & Ward</TableHead>
                <TableHead>Status & SLA</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => {
                const isBreached = checkSLABreach(report);
                const isMasked = !showMaskedData[report.id];
                const citizenDisplay = report.isAnonymous 
                  ? "Anonymous Citizen" 
                  : (isMasked && report.citizenPhone ? `98XXXXXX${report.citizenPhone.slice(-2)}` : `${report.citizenName} (${report.citizenPhone})`);

                return (
                  <TableRow key={report.id} className={isBreached ? "bg-red-50/50" : ""}>
                    <TableCell>
                      <div className="font-mono font-medium">{report.id}</div>
                      <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        {citizenDisplay}
                        {!report.isAnonymous && report.citizenPhone && (
                          <button onClick={() => toggleMask(report.id)} className="text-gray-400 hover:text-blue-600">
                            {isMasked ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          </button>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{report.category}</div>
                      <div className="text-xs text-gray-500 mt-1">{report.ward}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col items-start gap-1">
                        <Badge variant="outline" className={getStatusColor(report.status)}>{report.status}</Badge>
                        {isBreached && (
                          <Badge variant="destructive" className="flex items-center gap-1 text-[10px] py-0">
                            <AlertTriangle className="w-3 h-3" /> Breached (Lvl: {report.escalationLevel})
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select 
                        value={report.assignedTo || "unassigned"} 
                        onValueChange={(val) => assignReport(report.id, val)}
                        disabled={report.status === 'Closed' || report.status === 'Resolved'}
                      >
                        <SelectTrigger className="w-36 h-8 text-xs">
                          <SelectValue placeholder="Assign Dept" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="unassigned">Unassigned</SelectItem>
                          {DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => { setSelectedReport(report); setNewStatus(report.status); setActionDialog('status'); }}
                          disabled={report.status === 'Closed'}
                        >
                          Update
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => { setSelectedReport(report); setActionDialog('false'); }}
                          disabled={report.status === 'Closed'}
                        >
                          <ShieldAlert className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Action Dialogs */}
      <Dialog open={!!actionDialog} onOpenChange={() => setActionDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionDialog === 'status' ? `Update Report ${selectedReport?.id}` : `Mark Report ${selectedReport?.id} as False`}
            </DialogTitle>
            <DialogDescription>
              {actionDialog === 'status' 
                ? 'Update the status and add resolution notes. Photos would be uploaded here.' 
                : 'Flag this report as false or duplicate. This action will close the report.'}
            </DialogDescription>
          </DialogHeader>
          
          {actionDialog === 'status' && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">New Status</label>
                <Select value={newStatus} onValueChange={setNewStatus}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Acknowledged">Acknowledged</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Resolution Notes (Optional)</label>
                <Textarea 
                  value={adminNotes} 
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="E.g. Pothole filled. See attached photo."
                />
              </div>
              {newStatus === 'Resolved' && (
                <div className="p-3 bg-blue-50 border rounded text-sm text-blue-800">
                  <p>In a full implementation, you would upload a resolution photo here.</p>
                </div>
              )}
            </div>
          )}

          {actionDialog === 'false' && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Reason for closing</label>
                <Select value={falseReason} onValueChange={setFalseReason}>
                  <SelectTrigger><SelectValue placeholder="Select reason" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Vendor harassment risk">Vendor harassment risk</SelectItem>
                    <SelectItem value="No issue found">No issue found</SelectItem>
                    <SelectItem value="Duplicate">Duplicate of existing report</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <p className="text-xs text-gray-500">
                <ShieldAlert className="inline w-3 h-3 mr-1" />
                Harassment Safeguard: Repeated false reports against same location trigger a review flag.
              </p>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setActionDialog(null)}>Cancel</Button>
            <Button onClick={handleUpdateStatus} disabled={actionDialog === 'false' && !falseReason}>
              Confirm Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
