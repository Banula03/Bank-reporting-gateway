import { useReportLogic } from "@/feature/report/hooks/use-report";
import { ReportView } from "@/feature/report/report-view";
import { Suspense } from "react";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/**
 * REPORT PAGE (Server Component)
 * Only handles Routing. Logic is in the feature hook.
 */
export default async function ReportPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const token = typeof params.token === "string" ? params.token : null;

  // 1. Delegate all logic to the unified feature hook
  const result = await useReportLogic(token);

  // If for some reason the hook didn't redirect and didn't return a result
  if (!result || !result.valid) {
    return <div>Unauthorized Access</div>;
  }

  // 2. Render UI
  return (
    <Suspense fallback={<div>Loading UI...</div>}>
      <ReportView 
        reportID={result.reportID!} 
        userID={result.userID!} 
        reportUrl={result.reportUrl!} 
      />
    </Suspense>
  );
}
