import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
  createConversation,
  exportConversation,
  getConversation,
  listChats,
  removeConversation,
  searchConversation,
  sendMessage,
  toggleSaveChat,
  updateConversation,
} from '../controllers/chatController.js';

const router = Router();

router.get('/', protect, listChats);
router.get('/history', protect, listChats);
router.post('/', protect, createConversation);
router.get('/search', protect, searchConversation);
router.get('/:chatId', protect, getConversation);
router.patch('/:chatId', protect, updateConversation);
router.delete('/:chatId', protect, removeConversation);
router.get('/:chatId/export', protect, exportConversation);
router.post('/:chatId/messages', protect, sendMessage);
router.patch('/:chatId/save', protect, toggleSaveChat);

export default router;
