import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';

function mapUser(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    avatarUrl: row.avatarUrl,
    createdAt: row.createdAt,
  };
}

export async function findUserByEmail(email) {
  const result = await query('SELECT TOP 1 * FROM Users WHERE email = @email', { email });
  return mapUser(result.recordset[0]);
}

export async function findAuthUserByEmail(email) {
  const result = await query('SELECT TOP 1 * FROM Users WHERE email = @email', { email });
  return result.recordset[0] || null;
}

export async function getUserById(id) {
  const result = await query('SELECT TOP 1 * FROM Users WHERE id = @id', { id });
  return mapUser(result.recordset[0]);
}

export async function getAuthUserById(id) {
  const result = await query('SELECT TOP 1 * FROM Users WHERE id = @id', { id });
  return result.recordset[0] || null;
}

export async function createUser({ name, email, password, role = 'user', googleId = null, avatarUrl = null }) {
  const passwordHash = password ? await bcrypt.hash(password, 12) : null;
  const result = await query(
    `INSERT INTO Users (name, email, passwordHash, role, googleId, avatarUrl)
     OUTPUT INSERTED.id, INSERTED.name, INSERTED.email, INSERTED.role, INSERTED.avatarUrl, INSERTED.createdAt
     VALUES (@name, @email, @passwordHash, @role, @googleId, @avatarUrl)`,
    { name, email, passwordHash, role, googleId, avatarUrl }
  );

  return mapUser(result.recordset[0]);
}

export async function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}

export async function upsertOAuthUser({ name, email, googleId, avatarUrl }) {
  const existing = await query('SELECT TOP 1 * FROM Users WHERE email = @email', { email });
  if (existing.recordset[0]) {
    await query(
      'UPDATE Users SET googleId = COALESCE(@googleId, googleId), avatarUrl = COALESCE(@avatarUrl, avatarUrl) WHERE id = @id',
      { googleId, avatarUrl, id: existing.recordset[0].id }
    );
    return mapUser(existing.recordset[0]);
  }

  return createUser({ name, email, password: null, googleId, avatarUrl });
}

export async function updateUserProfile(id, payload) {
  const result = await query(
    `UPDATE Users
     SET name = COALESCE(@name, name),
         avatarUrl = COALESCE(@avatarUrl, avatarUrl)
     OUTPUT INSERTED.id, INSERTED.name, INSERTED.email, INSERTED.role, INSERTED.avatarUrl, INSERTED.createdAt
     WHERE id = @id`,
    { id, name: payload.name || null, avatarUrl: payload.avatarUrl || null }
  );

  return mapUser(result.recordset[0]);
}

export async function updateUserPassword(id, password) {
  const passwordHash = await bcrypt.hash(password, 12);
  await query('UPDATE Users SET passwordHash = @passwordHash WHERE id = @id', { id, passwordHash });
}

export async function deleteUser(id) {
  await query('DELETE FROM Users WHERE id = @id', { id });
}
