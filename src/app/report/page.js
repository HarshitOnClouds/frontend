"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { CATEGORIES, WARDS } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Camera, MapPin, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function ReportIssue() {
  const router = useRouter();
  const { reports, addReport } = useStore();
  
  const [category, setCategory] = useState("");
  const [ward, setWard] = useState("");
  const [description, setDescription] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [citizenName, setCitizenName] = useState("");
  const [citizenPhone, setCitizenPhone] = useState("");
  const [photoPreview, setPhotoPreview] = useState(null);
  const [consentGiven, setConsentGiven] = useState(false);
  
  const [duplicateNudge, setDuplicateNudge] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoPreview(url);
    }
  };

  const handleCategoryChange = (val) => {
    setCategory(val);
    
    // Check for nearby duplicates (mock logic: same category, reported recently)
    const recentDuplicate = reports.find(
      r => r.category === val && r.status !== 'Closed' && r.status !== 'Resolved'
    );
    
    if (recentDuplicate) {
      setDuplicateNudge(recentDuplicate);
    } else {
      setDuplicateNudge(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!consentGiven) return;

    addReport({
      category,
      ward,
      description,
      isAnonymous,
      citizenName: isAnonymous ? "Anonymous Citizen" : citizenName,
      citizenPhone: isAnonymous ? "" : citizenPhone,
      photo: photoPreview || "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400", // fallback mock photo
      location: { lat: 28.6139 + (Math.random() - 0.5) * 0.05, lng: 77.2090 + (Math.random() - 0.5) * 0.05 }, // mock random near Delhi
    });
    
    router.push("/my-reports");
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Report an Issue</CardTitle>
          <CardDescription>
            Submit details about an infrastructure or sanitation issue in your ward.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={handleCategoryChange} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select issue category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => (
                    <SelectItem key={c} value={c}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Ward</Label>
              <Select value={ward} onValueChange={setWard} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select your ward" />
                </SelectTrigger>
                <SelectContent>
                  {WARDS.map(w => (
                    <SelectItem key={w} value={w}>{w}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea 
                placeholder="Provide details about the issue..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label>Photo Upload (Optional)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors cursor-pointer relative overflow-hidden">
                {photoPreview ? (
                  <img src={photoPreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <>
                    <Camera className="w-8 h-8 mb-2" />
                    <span className="text-sm">Click to upload or take a photo</span>
                  </>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePhotoUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Location (Geo-tag)</Label>
              <div className="bg-gray-100 rounded-lg h-32 flex items-center justify-center text-gray-500 relative overflow-hidden">
                 {/* Static map placeholder */}
                 <img 
                   src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" 
                   alt="Map placeholder" 
                   className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale"
                 />
                 <div className="z-10 flex items-center gap-2 bg-white/90 px-3 py-1.5 rounded-full shadow-sm text-sm font-medium">
                   <MapPin className="w-4 h-4 text-blue-500" />
                   Location will be auto-detected
                 </div>
              </div>
            </div>

            <div className="pt-4 border-t space-y-4">
              <h3 className="font-semibold text-lg">Your Details</h3>
              
              <div className="flex items-center gap-2 mb-4">
                <input 
                  type="checkbox" 
                  id="anonymous" 
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="anonymous" className="font-normal cursor-pointer">Submit anonymously (hide my details from administrators)</Label>
              </div>

              {!isAnonymous && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input 
                      value={citizenName}
                      onChange={(e) => setCitizenName(e.target.value)}
                      required={!isAnonymous}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input 
                      type="tel"
                      value={citizenPhone}
                      onChange={(e) => setCitizenPhone(e.target.value)}
                      required={!isAnonymous}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2 mt-4 p-4 bg-blue-50 text-blue-900 rounded-md text-sm">
                <input 
                  type="checkbox" 
                  id="consent" 
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-1 rounded border-blue-300"
                  required
                />
                <Label htmlFor="consent" className="font-normal text-xs leading-relaxed cursor-pointer">
                  I consent to the collection and processing of my data for the purpose of issue resolution, 
                  in accordance with the DPDP Act 2023. Data will be minimized and used solely for this purpose.
                </Label>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={!consentGiven}>
              Submit Report
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Duplicate Nudge Dialog */}
      <Dialog open={!!duplicateNudge} onOpenChange={() => setDuplicateNudge(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-amber-600">
              <AlertCircle className="w-5 h-5" />
              Similar Issue Found
            </DialogTitle>
            <DialogDescription>
              We noticed a similar <strong>{duplicateNudge?.category}</strong> issue was recently reported nearby.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-gray-50 p-4 rounded-md text-sm border">
            <p className="font-medium mb-1">{duplicateNudge?.description}</p>
            <p className="text-gray-500">Reported on: {new Date(duplicateNudge?.createdAt).toLocaleDateString()}</p>
            <p className="text-gray-500">Status: {duplicateNudge?.status}</p>
          </div>
          <DialogFooter className="flex gap-2 sm:justify-end">
            <Button variant="outline" onClick={() => setDuplicateNudge(null)}>
              Continue with my report
            </Button>
            <Button onClick={() => {
              // Mock upvote behavior
              setDuplicateNudge(null);
              router.push("/my-reports");
            }}>
              Upvote existing issue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
