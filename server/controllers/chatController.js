import { asyncHandler } from '../utils/asyncHandler.js';
import { addMessage, createChat, deleteChat, getChatById, getChatsByUser, getMessages, renameChat, saveChat, searchChats } from '../models/chatModel.js';
import { generateAIResponse } from '../services/aiService.js';

export const listChats = asyncHandler(async (request, response) => {
  const chats = await getChatsByUser(request.user.id);
  response.json({ success: true, chats });
});

export const createConversation = asyncHandler(async (request, response) => {
  const chat = await createChat(request.user.id, request.body.title || 'New Chat');
  response.status(201).json({ success: true, chat });
});

export const getConversation = asyncHandler(async (request, response) => {
  const chat = await getChatById(request.params.chatId, request.user.id);
  if (!chat) {
    return response.status(404).json({ success: false, message: 'Chat not found' });
  }

  const messages = await getMessages(request.params.chatId);
  response.json({ success: true, chat, messages });
});

export const updateConversation = asyncHandler(async (request, response) => {
  const chat = await renameChat(request.params.chatId, request.user.id, request.body.title);
  response.json({ success: true, chat });
});

export const removeConversation = asyncHandler(async (request, response) => {
  await deleteChat(request.params.chatId, request.user.id);
  response.json({ success: true, message: 'Chat deleted' });
});

export const searchConversation = asyncHandler(async (request, response) => {
  const chats = await searchChats(request.user.id, request.query.q || '');
  response.json({ success: true, chats });
});

export const exportConversation = asyncHandler(async (request, response) => {
  const chat = await getChatById(request.params.chatId, request.user.id);
  const messages = await getMessages(request.params.chatId);
  response.json({ success: true, chat, messages });
});

export const sendMessage = asyncHandler(async (request, response) => {
  try {
    const { content } = request.body;
    const chatId = request.params.chatId;
    await addMessage(chatId, 'user', content);
    const generatedText = await generateAIResponse({ prompt: content, messages: await getMessages(chatId) });
    await addMessage(chatId, 'assistant', generatedText);
    response.json({ success: true, reply: generatedText });
  } catch (error) {
    response.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export const toggleSaveChat = asyncHandler(async (request, response) => {
  const chat = await saveChat(request.params.chatId, request.user.id, Boolean(request.body.isSaved));
  response.json({ success: true, chat });
});
