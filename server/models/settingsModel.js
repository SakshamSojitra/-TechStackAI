import { query } from '../config/db.js';

export async function getUserSettings(userId) {
  const result = await query('SELECT TOP 1 * FROM Settings WHERE userId = @userId', { userId });
  return result.recordset[0] || null;
}

export async function upsertUserSettings(userId, payload) {
  const existing = await getUserSettings(userId);
  if (existing) {
    const result = await query(
      `UPDATE Settings
       SET darkMode = @darkMode,
           notifications = @notifications,
           language = @language,
           privacyLevel = @privacyLevel,
           securityLevel = @securityLevel
       OUTPUT INSERTED.*
       WHERE userId = @userId`,
      { userId, ...payload }
    );
    return result.recordset[0];
  }

  const result = await query(
    `INSERT INTO Settings (userId, darkMode, notifications, language, privacyLevel, securityLevel)
     OUTPUT INSERTED.*
     VALUES (@userId, @darkMode, @notifications, @language, @privacyLevel, @securityLevel)`,
    { userId, ...payload }
  );
  return result.recordset[0];
}
