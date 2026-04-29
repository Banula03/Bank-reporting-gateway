import { Suspense } from "react";
import { ErrorView } from "@/feature/error-access/error-view";

export default function ErrorAccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <Suspense fallback={<div>Loading...</div>}>
        <ErrorView />
      </Suspense>
    </div>
  );
}

