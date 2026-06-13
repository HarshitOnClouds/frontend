"use client";

import { useStore } from "@/lib/store";
import { SLA_POLICY } from "@/lib/config";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { differenceInHours } from "date-fns";

export default function MyReports() {
  const { reports } = useStore();
  
  // For demo purposes, we'll show all reports, but normally this would be filtered by user ID
  const myReports = reports.slice(0, 5); // Just show the top 5 recent ones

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

  const checkSLABreach = (report) => {
    if (report.status === 'Closed' || report.status === 'Resolved') return false;
    const policyHours = SLA_POLICY[report.category]?.hours || 24;
    const hoursSinceCreation = differenceInHours(new Date(), new Date(report.createdAt));
    return hoursSinceCreation > policyHours;
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">My Reports</h1>
        <p className="text-gray-500">Track the status and progress of the issues you've reported.</p>
      </div>

      <div className="space-y-6">
        {myReports.map(report => {
          const isBreached = checkSLABreach(report);
          
          return (
            <Card key={report.id} className={`overflow-hidden ${isBreached ? 'border-red-300 shadow-sm' : ''}`}>
              <CardHeader className="bg-gray-50/50 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm text-gray-500">{report.id}</span>
                      <Badge variant="outline" className={getStatusColor(report.status)}>{report.status}</Badge>
                      {isBreached && (
                        <Badge variant="destructive" className="flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" /> SLA Breached
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl">{report.category}</CardTitle>
                    <CardDescription className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" /> {report.ward}
                    </CardDescription>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div className="flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" />
                      {new Date(report.createdAt).toLocaleDateString()}
                    </div>
                    <div className="mt-1">
                      SLA: {SLA_POLICY[report.category]?.label}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-gray-700 mb-6">{report.description}</p>
                
                {/* Progress Stepper */}
                <div className="relative">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
                  <div className="flex justify-between relative z-10">
                    {['Submitted', 'Acknowledged', 'In Progress', 'Resolved'].map((step, idx) => {
                      const stepIndex = ['Submitted', 'Acknowledged', 'In Progress', 'Resolved', 'Closed'].indexOf(step);
                      const currentStepIndex = ['Submitted', 'Acknowledged', 'In Progress', 'Resolved', 'Closed'].indexOf(report.status);
                      
                      const isCompleted = stepIndex <= currentStepIndex;
                      const isCurrent = stepIndex === currentStepIndex;
                      
                      return (
                        <div key={step} className="flex flex-col items-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mb-2
                            ${isCompleted ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}
                            ${isCurrent ? 'ring-4 ring-blue-100' : ''}
                          `}>
                            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                          </div>
                          <span className={`text-xs ${isCompleted ? 'font-medium text-gray-900' : 'text-gray-500'}`}>
                            {step}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {report.resolutionPhoto && report.status === 'Resolved' && (
                  <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
                    <h4 className="font-medium text-green-900 mb-2">Resolution Proof</h4>
                    <img src={report.resolutionPhoto} alt="Resolved issue" className="h-32 rounded object-cover" />
                  </div>
                )}
                
                {report.status === 'Closed' && report.resolution === 'False/Duplicate' && (
                  <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-100">
                    <h4 className="font-medium text-red-900 mb-1 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" /> Issue Closed
                    </h4>
                    <p className="text-sm text-red-800">This report was marked as: {report.falseReason}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
