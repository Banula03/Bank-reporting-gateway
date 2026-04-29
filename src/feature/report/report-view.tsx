"use client";

import { useEffect } from "react";
import { useReport } from "./hooks/use-report";

interface ReportViewProps {
  reportID: string;
  userID: string;
  reportUrl: string;
}

export function ReportView({ reportID, userID, reportUrl }: ReportViewProps) {
  // We still initialize the hook for actions if needed, 
  // but we are removing the UI elements.
  const { handlePrint } = useReport();

  useEffect(() => {
    console.log("%c[Report View] Success: 200 OK", "color: #28a745; font-weight: bold;");
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif", maxWidth: "600px" }}>
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>Report Details</h1>
      
      <div style={{ padding: "20px", border: "1px solid #eee", borderRadius: "8px", backgroundColor: "#fafafa" }}>
        <p style={{ margin: "10px 0" }}>
          <strong>User ID:</strong> {userID}
        </p>
        <p style={{ margin: "10px 0" }}>
          <strong>Report ID:</strong> {reportID}
        </p>
      </div>

      <p style={{ marginTop: "20px", fontSize: "12px", color: "#666" }}>
        The report content has been hidden as requested.
      </p>
    </div>
  );
}
