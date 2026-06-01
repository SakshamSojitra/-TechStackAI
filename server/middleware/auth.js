import jwt from 'jsonwebtoken';
import { getUserById } from '../models/userModel.js';

export async function protect(request, response, next) {
  const header = request.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return response.status(401).json({ success: false, message: 'Not authorized' });
  }

  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await getUserById(decoded.sub);
    if (!user) {
      return response.status(401).json({ success: false, message: 'User not found' });
    }

    request.user = user;
    next();
  } catch {
    return response.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}

export function authorize(...roles) {
  return (request, response, next) => {
    if (!roles.includes(request.user?.role)) {
      return response.status(403).json({ success: false, message: 'Forbidden' });
    }

    next();
  };
}
