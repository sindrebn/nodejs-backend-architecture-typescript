export type Activity = {
  type: string;
  timestamp: number;
  metadata: Record<string, unknown>;
};

export type UserActivityReport = {
  userId: string;
  loginCount: number;
  purchaseCount: number;
  lastActive: number | null;
};

export function analyzeUserActivity(
  userId: string,
  events: Activity[],
): UserActivityReport {
  let loginCount = 0;
  let purchaseCount = 0;
  let lastActive: number | null = null;

  for (const event of events) {
    if (event.type === 'LOGIN') {
      loginCount = loginCount + 1;
      if (lastActive === null || event.timestamp > lastActive) {
        lastActive = event.timestamp;
      }
    }

    if (event.type === 'PURCHASE') {
      purchaseCount = purchaseCount + 1;
      if (lastActive === null || event.timestamp > lastActive) {
        lastActive = event.timestamp;
      }
    }
  }

  const report: UserActivityReport = {
    userId: userId,
    loginCount: loginCount,
    purchaseCount: purchaseCount,
    lastActive: lastActive,
  };

  return report;
}
