"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export function useErrorAccess() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [referenceId, setReferenceId] = useState("");

  // Generate the ID only once after the component mounts on the client.
  // This prevents the server/client mismatch.
  useEffect(() => {
    setReferenceId(Math.random().toString(36).substr(2, 9).toUpperCase());
  }, []);
  
  const code = searchParams.get("code") || "ACCESS_DENIED";
  const reason = searchParams.get("reason") || "You do not have permission to access this resource.";

  const handleBackToDashboard = () => router.push("/");

  return {
    code,
    reason,
    handleBackToDashboard,
    referenceId
  };
}
