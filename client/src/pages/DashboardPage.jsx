import { useMemo, useState } from 'react';
import { FiRefreshCcw, FiSave, FiDownload, FiMessageSquare, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';
import api from '../services/api';
import GlassCard from '../components/GlassCard';
import StatCard from '../components/StatCard';
import ChatComposer from '../components/ChatComposer';
import MarkdownMessage from '../components/MarkdownMessage';
import Button from '../components/Button';

const initialMessages = [
  { role: 'assistant', content: 'Welcome to TechStack AI. I can help you write code, design flows, analyze documents, and draft product decisions.' },
  { role: 'user', content: 'Create a secure authentication flow for a SaaS dashboard.' },
  {
    role: 'assistant',
    content: 'Use JWT for session tokens, hashed passwords, rate limiting, and protected routes.\n\n```js\napp.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));\n```',
  },
];

export default function DashboardPage() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const [streaming, setStreaming] = useState(false);
  const [selectedChat, setSelectedChat] = useState('Product Strategy');

  const chatList = useMemo(
    () => ['Product Strategy', 'Landing Page Audit', 'SQL Server Planning', 'Gemini Prompt Lab'],
    []
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!message.trim()) {
      return;
    }

    const nextMessages = [...messages, { role: 'user', content: message.trim() }];
    setMessages(nextMessages);
    setMessage('');
    setStreaming(true);

    try {
      const { data } = await api.post('/ai/generate', {
        messages: nextMessages,
        chatName: selectedChat,
      });
      setMessages((current) => [...current, { role: 'assistant', content: data.response }]);
    } catch (error) {
      const errorMessage = error?.response?.data?.message || 'Unable to reach the AI service right now.';
      setMessages((current) => [...current, { role: 'assistant', content: errorMessage }]);
    } finally {
      setStreaming(false);
    }
  };

  const handleCopy = async (content) => {
    await navigator.clipboard.writeText(content);
  };

  const handleRegenerate = async () => {
    const lastUserMessage = [...messages].reverse().find((item) => item.role === 'user');
    if (!lastUserMessage) {
      return;
    }

    setStreaming(true);
    try {
      const { data } = await api.post('/ai/generate', {
        messages: messages.filter((item) => item !== lastUserMessage),
        prompt: lastUserMessage.content,
        chatName: selectedChat,
      });
      setMessages((current) => [...current, { role: 'assistant', content: data.response }]);
    } catch (error) {
      const errorMessage = error?.response?.data?.message || 'Unable to reach the AI service right now.';
      setMessages((current) => [...current, { role: 'assistant', content: errorMessage }]);
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="relative min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Active Chats" value="24" delta="+12%" />
          <StatCard label="Messages Today" value="118" delta="Premium" />
          <StatCard label="AI Uptime" value="99.98%" delta="Stable" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
          <GlassCard className="p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Chats</p>
                <h2 className="mt-2 text-lg font-semibold text-white">Workspaces</h2>
              </div>
              <Button variant="ghost" className="px-3 py-2 text-xs">
                <FiSave /> New
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3">
              <FiSearch className="text-slate-500" />
              <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500" placeholder="Search chats" />
            </div>
            <div className="mt-4 space-y-2">
              {chatList.map((chat) => (
                <button
                  key={chat}
                  type="button"
                  onClick={() => setSelectedChat(chat)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
                    selectedChat === chat ? 'bg-accent/15 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <FiMessageSquare />
                  <span>{chat}</span>
                </button>
              ))}
            </div>
          </GlassCard>

          <div className="space-y-4">
            <GlassCard className="p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Current conversation</p>
                  <h1 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">{selectedChat}</h1>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="secondary" className="px-4 py-2 text-xs" onClick={handleRegenerate}>
                    <FiRefreshCcw /> Regenerate
                  </Button>
                  <Button variant="ghost" className="px-4 py-2 text-xs">
                    <FiDownload /> Export
                  </Button>
                </div>
              </div>
            </GlassCard>

            <div className="space-y-4 rounded-[2rem] border border-white/10 bg-white/3 p-4 md:p-6">
              {messages.map((entry, index) => (
                <motion.div
                  key={`${entry.role}-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                  className={`flex ${entry.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[92%] ${entry.role === 'user' ? 'ml-auto' : 'mr-auto'}`}>
                    {entry.role === 'user' ? (
                      <div className="rounded-3xl rounded-br-md border border-accent/20 bg-accent/15 px-4 py-3 text-sm text-white">
                        {entry.content}
                      </div>
                    ) : (
                      <MarkdownMessage content={entry.content} onCopy={handleCopy} />
                    )}
                  </div>
                </motion.div>
              ))}

              {streaming && (
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:120ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-accent [animation-delay:240ms]" />
                  </div>
                  TechStack AI is typing...
                </div>
              )}
            </div>

            <ChatComposer
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onSubmit={handleSubmit}
              streaming={streaming}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
