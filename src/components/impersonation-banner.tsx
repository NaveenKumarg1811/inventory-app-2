'use client';

import { AlertTriangle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ImpersonationBanner() {
  // In a real app, this would be driven by state
  const isImpersonating = true; 
  const impersonatedUser = 'Alice Smith (alice@mail.com)';

  if (!isImpersonating) {
    return null;
  }

  return (
    <div className="bg-yellow-400 text-black p-3 text-center text-sm font-semibold flex items-center justify-center gap-4">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-5 w-5" />
        <span>You are currently impersonating <strong>{impersonatedUser}</strong>.</span>
      </div>
      <Button variant="ghost" size="sm" className="h-auto px-2 py-1 text-black hover:bg-yellow-500/50">
        <X className="h-4 w-4 mr-1" />
        Exit Impersonation
      </Button>
    </div>
  );
}
