import { query } from '../config/db.js';

export async function getChatsByUser(userId) {
  const result = await query(
    `SELECT c.id, c.title, c.isSaved, c.updatedAt, COUNT(m.id) AS messageCount
     FROM Chats c
     LEFT JOIN Messages m ON m.chatId = c.id
     WHERE c.userId = @userId
     GROUP BY c.id, c.title, c.isSaved, c.updatedAt
     ORDER BY c.updatedAt DESC`,
    { userId }
  );

  return result.recordset;
}

export async function createChat(userId, title) {
  const result = await query(
    `INSERT INTO Chats (userId, title)
     OUTPUT INSERTED.id, INSERTED.title, INSERTED.isSaved, INSERTED.updatedAt
     VALUES (@userId, @title, 0)`,
    { userId, title }
  );

  return result.recordset[0];
}

export async function getChatById(chatId, userId) {
  const result = await query('SELECT TOP 1 * FROM Chats WHERE id = @chatId AND userId = @userId', { chatId, userId });
  return result.recordset[0] || null;
}

export async function renameChat(chatId, userId, title) {
  const result = await query(
    `UPDATE Chats SET title = @title, updatedAt = SYSUTCDATETIME()
     OUTPUT INSERTED.id, INSERTED.title, INSERTED.isSaved, INSERTED.updatedAt
     WHERE id = @chatId AND userId = @userId`,
    { chatId, userId, title }
  );

  return result.recordset[0] || null;
}

export async function deleteChat(chatId, userId) {
  await query('DELETE FROM Chats WHERE id = @chatId AND userId = @userId', { chatId, userId });
}

export async function saveChat(chatId, userId, isSaved) {
  const result = await query(
    `UPDATE Chats SET isSaved = @isSaved, updatedAt = SYSUTCDATETIME()
     OUTPUT INSERTED.id, INSERTED.title, INSERTED.isSaved, INSERTED.updatedAt
     WHERE id = @chatId AND userId = @userId`,
    { chatId, userId, isSaved: isSaved ? 1 : 0 }
  );

  return result.recordset[0] || null;
}

export async function searchChats(userId, searchTerm) {
  const result = await query(
    `SELECT id, title, isSaved, updatedAt
     FROM Chats
     WHERE userId = @userId AND title LIKE '%' + @searchTerm + '%'
     ORDER BY updatedAt DESC`,
    { userId, searchTerm }
  );

  return result.recordset;
}

export async function getMessages(chatId) {
  const result = await query(
    `SELECT id, chatId, role, content, createdAt
     FROM Messages
     WHERE chatId = @chatId
     ORDER BY createdAt ASC`,
    { chatId }
  );

  return result.recordset;
}

export async function addMessage(chatId, role, content) {
  const result = await query(
    `INSERT INTO Messages (chatId, role, content)
     OUTPUT INSERTED.id, INSERTED.chatId, INSERTED.role, INSERTED.content, INSERTED.createdAt
     VALUES (@chatId, @role, @content)`,
    { chatId, role, content }
  );

  return result.recordset[0];
}
