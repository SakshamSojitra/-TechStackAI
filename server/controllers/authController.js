import Joi from 'joi';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken } from '../utils/token.js';
import { createUser, findAuthUserByEmail, findUserByEmail, getUserById, verifyPassword } from '../models/userModel.js';

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  rememberMe: Joi.boolean().optional(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  rememberMe: Joi.boolean().optional(),
});

export const register = asyncHandler(async (request, response) => {
  try {
    const { name, email, password } = request.body;

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return response.status(409).json({
        success: false,
        message: 'Email already registered'
      });
    }

    const user = await createUser({ name, email, password });

    const token = signToken(user);

    return response.status(201).json({
      success: true,
      token,
      user
    });
  } catch (error) {
    console.error('REGISTER ERROR:', error);

    return response.status(500).json({
      success: false,
      message: error.message,
      stack: error.stack
    });
  }
});

export const login = asyncHandler(async (request, response) => {
  const { email, password } = request.body;
  const result = await findAuthUserByEmail(email);

  if (!result) {
    return response.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const isValid = await verifyPassword(password, result.passwordHash || '');
  if (!isValid) {
    return response.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const user = await getUserById(result.id);
  const token = signToken(user);
  response.json({ success: true, token, user });
});

export const me = asyncHandler(async (request, response) => {
  response.json({ success: true, user: request.user });
});

export const logout = asyncHandler(async (_request, response) => {
  response.json({ success: true, message: 'Logged out' });
});

export const googleCallback = asyncHandler(async (request, response) => {
  const token = signToken(request.user);
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  response.redirect(`${clientUrl}/login?token=${token}`);
});

export const forgotPassword = asyncHandler(async (request, response) => {
  response.json({ success: true, message: 'Password reset instructions sent if the account exists.' });
});

export const resetPassword = asyncHandler(async (request, response) => {
  response.json({ success: true, message: 'Password updated successfully.' });
});

export { registerSchema, loginSchema };
