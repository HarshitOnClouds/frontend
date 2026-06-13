import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, FileText, LayoutDashboard, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-4">
          Community Issue Reporting
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          A transparent, efficient civic platform to report, track, and resolve community infrastructure and sanitation issues.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-blue-500">
          <CardHeader>
            <AlertCircle className="w-10 h-10 text-blue-500 mb-2" />
            <CardTitle>For Citizens</CardTitle>
            <CardDescription>Report and track local issues</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Submit reports with photos and geo-tags. Track the resolution progress in real-time.
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/report" className={cn(buttonVariants(), "w-full")}>
                New Report
              </Link>
              <Link href="/my-reports" className={cn(buttonVariants({ variant: "outline" }), "w-full")}>
                My Reports
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-green-500">
          <CardHeader>
            <ShieldCheck className="w-10 h-10 text-green-500 mb-2" />
            <CardTitle>For Administrators</CardTitle>
            <CardDescription>Manage and resolve reports</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Assign tasks, update statuses, and monitor SLA compliance across all wards.
            </p>
            <div className="flex flex-col gap-2 mt-auto">
              <Link href="/admin" className={cn(buttonVariants(), "w-full bg-green-600 hover:bg-green-700")}>
                Admin Dashboard
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-purple-500">
          <CardHeader>
            <LayoutDashboard className="w-10 h-10 text-purple-500 mb-2" />
            <CardTitle>Public Transparency</CardTitle>
            <CardDescription>View city-wide performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Explore aggregated data on issue resolutions, SLA compliance, and ward leaderboards.
            </p>
            <div className="flex flex-col gap-2">
              <Link href="/dashboard" className={cn(buttonVariants(), "w-full bg-purple-600 hover:bg-purple-700")}>
                View Dashboard
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 text-center text-sm text-gray-500">
        <Link href="/privacy-policy" className="hover:underline flex items-center justify-center gap-1">
          <FileText className="w-4 h-4" />
          Data Privacy & DPDP Act Compliance Policy
        </Link>
      </div>
    </div>
  );
}
