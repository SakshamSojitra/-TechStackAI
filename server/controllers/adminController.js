import { asyncHandler } from '../utils/asyncHandler.js';
import { getAdminSummary } from '../models/adminModel.js';
import { query } from '../config/db.js';

export const dashboard = asyncHandler(async (_request, response) => {
  const summary = await getAdminSummary();
  response.json({ success: true, summary });
});

export const listUsers = asyncHandler(async (_request, response) => {
  const result = await query('SELECT id, name, email, role, createdAt FROM Users ORDER BY createdAt DESC');
  response.json({ success: true, users: result.recordset });
});

export const listReports = asyncHandler(async (_request, response) => {
  response.json({ success: true, reports: [] });
});
