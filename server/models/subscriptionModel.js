import { query } from '../config/db.js';

export async function getPlans() {
  const result = await query('SELECT * FROM Subscriptions ORDER BY price ASC');
  return result.recordset;
}

export async function getUserSubscription(userId) {
  const result = await query(
    `SELECT TOP 1 s.*
     FROM UserSubscriptions us
     INNER JOIN Subscriptions s ON s.id = us.subscriptionId
     WHERE us.userId = @userId
     ORDER BY us.createdAt DESC`,
    { userId }
  );

  return result.recordset[0] || null;
}

export async function attachSubscription(userId, subscriptionId, status = 'active') {
  const result = await query(
    `INSERT INTO UserSubscriptions (userId, subscriptionId, status)
     OUTPUT INSERTED.id, INSERTED.userId, INSERTED.subscriptionId, INSERTED.status, INSERTED.createdAt
     VALUES (@userId, @subscriptionId, @status)`,
    { userId, subscriptionId, status }
  );

  return result.recordset[0];
}
