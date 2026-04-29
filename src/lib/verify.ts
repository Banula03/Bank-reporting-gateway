import redis from "./redis";

export interface VerificationResult {
  valid: boolean;
  reportID?: string;
  userID?: string;
  errorCode?: string;
  message?: string;
  reportUrl?: string;
}

/**
 * Verifies a token directly against Redis.
 * Can be used in Server Components and API Routes.
 */
export async function verifyToken(token: string | null): Promise<VerificationResult> {
  if (!token) {
    return {
      valid: false,
      errorCode: "MISSING_TOKEN",
      message: "No token provided.",
    };
  }

  const appId = process.env.APP_ID;
  if (!appId) {
    console.error("[Verify Utility] APP_ID is not set in environment.");
    return {
      valid: false,
      errorCode: "SERVER_CONFIG_ERROR",
      message: "Server misconfiguration.",
    };
  }

  const redisKey = `${appId}-${token}`;

  try {
    const list = await redis.lrange(redisKey, 0, -1);

    if (!list || list.length === 0) {
      return {
        valid: false,
        errorCode: "TOKEN_EXPIRED",
        message: "Your session has expired or is invalid.",
      };
    }

    const [userID, reportID] = list;
    const reportServerUrl = process.env.REPORT_SERVER_URL || "http://your-report-server.com";
    
    return {
      valid: true,
      reportID,
      userID,
      reportUrl: `${reportServerUrl}/view/${reportID}`,
    };
  } catch (error) {
    console.error("[Verify Utility] Redis error:", error);
    return {
      valid: false,
      errorCode: "DATABASE_ERROR",
      message: "Could not verify token at this time.",
    };
  }
}
