import { asyncHandler } from '../utils/asyncHandler.js';
import { getUserSettings, upsertUserSettings } from '../models/settingsModel.js';

export const getSettings = asyncHandler(async (request, response) => {
  const settings = await getUserSettings(request.user.id);
  response.json({ success: true, settings });
});

export const updateSettings = asyncHandler(async (request, response) => {
  const settings = await upsertUserSettings(request.user.id, request.body);
  response.json({ success: true, settings });
});
