import { asyncHandler } from '../utils/asyncHandler.js';
import { deleteUser, getUserById, updateUserPassword, updateUserProfile } from '../models/userModel.js';

export const getProfile = asyncHandler(async (request, response) => {
  const user = await getUserById(request.user.id);
  response.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (request, response) => {
  const user = await updateUserProfile(request.user.id, request.body);
  response.json({ success: true, user });
});

export const changePassword = asyncHandler(async (request, response) => {
  await updateUserPassword(request.user.id, request.body.password);
  response.json({ success: true, message: 'Password updated successfully' });
});

export const removeAccount = asyncHandler(async (request, response) => {
  await deleteUser(request.user.id);
  response.json({ success: true, message: 'Account deleted' });
});
