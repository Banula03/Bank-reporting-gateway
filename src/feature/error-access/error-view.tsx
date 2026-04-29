"use client";

import { useEffect } from "react";
import { useErrorAccess } from "./hooks/use-error-access";

export function ErrorView() {
  const { code, reason } = useErrorAccess();

  useEffect(() => {
    console.error("%c[Error View] Access Denied: 401 Unauthorized", "color: #dc3545; font-weight: bold;");
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif", maxWidth: "500px", margin: "100px auto", border: "1px solid #f5c6cb", backgroundColor: "#f8d7da", borderRadius: "8px", color: "#721c24" }}>
      <h1 style={{ marginTop: 0 }}>Access Error</h1>
      
      <div style={{ margin: "20px 0" }}>
        <p><strong>Error Code:</strong> {code}</p>
        <p>{reason}</p>
      </div>
      
      <p style={{ fontSize: "12px", fontStyle: "italic", color: "#9c3a43", borderTop: "1px solid #f5c6cb", paddingTop: "15px" }}>
        Please contact your administrator if you believe this is an error.
      </p>
    </div>
  );
}
