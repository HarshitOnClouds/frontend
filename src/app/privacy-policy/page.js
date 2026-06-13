import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="text-center mb-10">
        <ShieldCheck className="w-16 h-16 text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Privacy Policy & DPDP Compliance</h1>
        <p className="text-gray-500">How we protect and manage your data.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Data Protection principles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-gray-700">
          <section>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">1. Purpose Limitation</h3>
            <p>
              Your data is collected exclusively for the purpose of addressing, managing, and resolving community issues reported on this platform. We do not use your personal information for marketing, profiling, or any other unrelated activities.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">2. Data Minimization</h3>
            <p>
              We only collect the absolute minimum data required to process your report. If you choose to submit a report anonymously, we do not store your name or phone number.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">3. Storage & Security</h3>
            <p>
              Your contact details are encrypted in transit and at rest. Administrators will only see a masked version of your phone number (e.g. 98XXXXXX21) unless they explicitly require it to contact you regarding the specific issue you reported.
            </p>
          </section>

          <section>
            <h3 className="font-semibold text-lg text-gray-900 mb-2">4. Your Rights (DPDP Act 2023)</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Right to Access:</strong> You can view all reports linked to your profile on the "My Reports" page.</li>
              <li><strong>Right to Correction:</strong> You may update your contact information or withdraw a report if it was submitted in error.</li>
              <li><strong>Right to Erasure:</strong> You can request the deletion of your personal data once the reported issue is closed.</li>
            </ul>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
