import { query } from '../config/db.js';

export async function getAdminSummary() {
  const result = await query(`
    SELECT
      (SELECT COUNT(*) FROM Users) AS totalUsers,
      (SELECT COUNT(*) FROM Users WHERE role = 'premium') AS premiumUsers,
      (SELECT COUNT(*) FROM Users WHERE lastLoginAt >= DATEADD(DAY, -30, SYSUTCDATETIME())) AS activeUsers,
      (SELECT ISNULL(SUM(amount), 0) FROM Payments WHERE status = 'paid') AS revenue,
      (SELECT COUNT(*) FROM Messages WHERE createdAt >= DATEADD(DAY, -30, SYSUTCDATETIME())) AS messagesLast30Days
  `);

  return result.recordset[0];
}
