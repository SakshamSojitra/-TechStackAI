import { FiArrowUp, FiPaperclip, FiSquare } from 'react-icons/fi';
import Button from './Button';
import TextField from './TextField';

export default function ChatComposer({ value, onChange, onSubmit, streaming = false }) {
  return (
    <form onSubmit={onSubmit} className="sticky bottom-0 z-10 border-t border-white/10 bg-bg/90 p-4 backdrop-blur-xl">
      <div className="glass-panel rounded-[1.75rem] p-3">
        <TextField
          aria-label="Message"
          name="message"
          value={value}
          onChange={onChange}
          placeholder="Ask TechStack AI anything..."
          className="border-none bg-transparent px-2 py-4 focus:bg-transparent"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button type="button" variant="ghost" className="px-3 py-2">
              <FiPaperclip /> Attach
            </Button>
            <Button type="button" variant="ghost" className="px-3 py-2">
              <FiSquare /> Stop
            </Button>
          </div>
          <Button type="submit" className="px-6 py-3" disabled={streaming}>
            {streaming ? 'Responding...' : 'Send'} <FiArrowUp />
          </Button>
        </div>
      </div>
    </form>
  );
}
