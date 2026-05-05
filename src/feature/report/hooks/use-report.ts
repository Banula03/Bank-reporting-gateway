
import { redirect } from "next/navigation";

/**
 * 1. SERVER LOGIC
 * This function only runs on the server.
 */
export async function useReportLogic(token: string | null) {
  // Guard: Ensure this code only runs on the server
  if (typeof window !== "undefined") return null;

  // We use require() inside the function to completely hide 
  // the 'ioredis' dependency from the browser's bundle.
  const { verifyToken } = await import("@/lib/verify");
  
  const result = await verifyToken(token);

  if (!result.valid) {
    const code = result.errorCode || "INVALID_SESSION";
    const reason = encodeURIComponent(result.message || "Session expired.");
    redirect(`/error-access?code=${code}&reason=${reason}`);
  }

  return result;
}

/**
 * 2. CLIENT LOGIC
 * Pure browser hook for handling UI actions.
 */
export function useReport() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return {
    handlePrint,
  };
}
