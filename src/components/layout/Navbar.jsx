'use client'
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [lang, setLang] = useState('EN');

  return (
    <nav className="border-b bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-700">
          <AlertCircle className="h-6 w-6" />
          <span>CivicReport</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <Link href="/report" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Report Issue
          </Link>
          <Link href="/my-reports" className="text-sm font-medium hover:text-blue-600 transition-colors">
            My Reports
          </Link>
          <Link href="/admin" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Admin
          </Link>
          <Link href="/dashboard" className="text-sm font-medium hover:text-blue-600 transition-colors">
            Dashboard
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setLang(lang === 'EN' ? 'HI' : 'EN')}
          >
            {lang === 'EN' ? 'हिंदी' : 'English'}
          </Button>
        </div>
      </div>
    </nav>
  );
}
