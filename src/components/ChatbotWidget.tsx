import { Bot, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { LiveDot } from '@/components/ui/live-dot';
import { playSoftClick } from '@/lib/sound';
import { cn } from '@/lib/utils';

type ChatMsg = {
  id: number;
  sender: 'bot' | 'user';
  text: string;
};

const QUICK_PROMPTS = [
  'What is in the ₹4,999 Starter plan?',
  'Do you build Android & iOS apps?',
  'How long does a full-stack site take?',
];

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 1,
      sender: 'bot',
      text: "Hello! How can we help you with WebWale's services, packages, or custom builds?",
    },
  ]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (overrideText?: string) => {
    const query = (overrideText ?? input).trim();
    if (!query || loading) return;

    playSoftClick(680);
    setMessages((prev) => [...prev, { id: Date.now(), sender: 'user', text: query }]);
    if (!overrideText) setInput('');
    setLoading(true);

    try {
      const response = await fetch('https://yashodeep2006-webwale-chatbot.hf.space/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = (await response.json()) as { answer?: string };
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'bot', text: data.answer || 'No response received.' },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: 'Could not reach the assistant right now. Feel free to message us on WhatsApp at +91 86050 60204.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end sm:right-5 sm:bottom-5">
      {open && (
        <div
          role="dialog"
          aria-label="WebWale AI Assistant"
          className="mb-3 flex h-[min(430px,calc(100dvh-6.5rem))] w-[min(350px,calc(100vw-3rem))] flex-col border-[1.5px] border-border bg-card shadow-tactile-lg dark:border-orange-50/20"
        >
          {/* Masterji square header */}
          <div className="flex items-center justify-between border-b-[1.5px] border-border bg-obsidian px-4 py-3 text-white dark:border-orange-50/15">
            <div className="flex items-center gap-2.5">
              <Bot className="size-4 text-brand" />
              <span className="font-mono text-xs font-semibold tracking-widest uppercase">
                WebWale AI
              </span>
              <LiveDot tone="success" className="text-[10px] text-emerald-400">
                Online
              </LiveDot>
            </div>
            <button
              type="button"
              onClick={() => {
                playSoftClick();
                setOpen(false);
              }}
              aria-label="Close assistant"
              className="flex size-9 cursor-pointer items-center justify-center text-neutral-300 transition-colors hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={bodyRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'max-w-[85%] border px-3 py-2 leading-relaxed',
                  msg.sender === 'user'
                    ? 'ml-auto border-border bg-obsidian text-white dark:border-orange-50/20'
                    : 'mr-auto border-border/25 bg-background text-foreground dark:border-orange-50/15',
                )}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="mr-auto border border-border/25 bg-background px-3 py-2 font-mono text-xs text-muted-foreground">
                Thinking...
              </div>
            )}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="cursor-pointer border border-border/30 bg-muted/60 px-2.5 py-1 text-left font-mono text-[11px] text-foreground transition-colors hover:border-brand hover:text-brand dark:border-orange-50/15"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Masterji underline input bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t-[1.5px] border-border/30 bg-background px-3 py-2.5 dark:border-orange-50/15"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about plans or apps..."
              className="masterji-input h-10 flex-1 text-base text-foreground placeholder:text-muted-foreground/70 sm:text-sm"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center bg-brand text-white transition-opacity disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          playSoftClick(680);
          setOpen((v) => !v);
        }}
        aria-label={open ? 'Close WebWale AI chat' : 'Open WebWale AI chat'}
        className="flex size-13 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-border bg-brand text-white shadow-tactile transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-tactile-lg"
      >
        {open ? <X className="size-5" /> : <Bot className="size-6" />}
      </button>
    </div>
  );
}
