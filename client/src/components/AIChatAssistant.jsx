import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, LoaderCircle, Send, Sparkles, X } from 'lucide-react';

const WELCOME_MESSAGE =
  "Hi! I'm DevTech's AI assistant. Ask about our services, suggested price ranges or how to get started. Please don't share sensitive personal, medical or financial information.";
const SUGGESTIONS = [
  'What services do you offer?',
  'How much does an MVP cost?',
  'Can you automate Excel workflows?',
];
const MAX_MESSAGE_LENGTH = 1200;

export default function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending, error]);

  const sendMessage = async (text) => {
    const content = text.trim();
    if (!content || sending) return;

    const nextMessages = [...messages, { role: 'user', content }];
    setMessages(nextMessages);
    setDraft('');
    setError('');
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages.slice(-10) }),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('The assistant response could not be read. Please try again.');
      }
      if (!response.ok) {
        const message =
          response.status === 403
            ? result.error === 'Forbidden'
              ? 'The AI assistant cannot be accessed from this site right now. Please contact DevTech.'
              : 'The AI assistant is waiting for Neon AI Gateway access or credits. Please contact DevTech in the meantime.'
            : result.error || 'The assistant is temporarily unavailable. Please try again.';
        throw new Error(message);
      }
      if (typeof result.reply !== 'string' || !result.reply.trim()) {
        throw new Error('The assistant returned an empty response. Please try again.');
      }
      setMessages((current) => [...current, { role: 'assistant', content: result.reply }]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.name === 'TypeError'
            ? 'We could not connect to the assistant. Please check your connection and try again.'
            : requestError.message
          : 'We could not reach the assistant. Please contact us instead.',
      );
    } finally {
      setSending(false);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    sendMessage(draft);
  };

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="DevTech AI assistant"
          className="fixed bottom-[calc(7.5rem+env(safe-area-inset-bottom))] left-2 right-2 z-[80] flex max-h-[calc(100dvh-9rem)] w-auto flex-col overflow-hidden rounded-2xl border border-white/70 bg-white/80 shadow-lift backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-ink-900/85 sm:left-auto sm:right-4 sm:w-[calc(100vw-2rem)] sm:max-w-sm md:bottom-24 md:max-h-[calc(100dvh-8rem)]"
        >
          <header className="flex items-center justify-between gap-3 border-b border-white/60 px-4 py-3 dark:border-white/10">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
                <Sparkles size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold">DevTech AI assistant</h2>
                <p className="text-xs text-ink-500 dark:text-ink-400">Services, pricing and next steps</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI assistant"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-ink-500 hover:bg-ink-100 dark:hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </header>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            <p className="max-w-[90%] rounded-2xl rounded-tl-sm border border-white/60 bg-white/70 px-3.5 py-3 text-sm leading-5 text-ink-800 backdrop-blur-sm dark:border-white/10 dark:bg-white/10 dark:text-ink-100">
              {WELCOME_MESSAGE}
            </p>
            {messages.map((message, index) => (
              <p
                key={`${message.role}-${index}`}
                className={`max-w-[90%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-3 text-sm leading-5 ${
                  message.role === 'user'
                    ? 'ml-auto rounded-tr-sm bg-brand-600 text-white'
                    : 'rounded-tl-sm border border-white/60 bg-white/70 text-ink-800 backdrop-blur-sm dark:border-white/10 dark:bg-white/10 dark:text-ink-100'
                }`}
              >
                {message.content}
              </p>
            ))}
            {sending && (
              <p className="flex items-center gap-2 text-xs text-ink-500 dark:text-ink-400">
                <LoaderCircle size={14} className="animate-spin" aria-hidden="true" />
                Thinking…
              </p>
            )}
            {error && (
              <div className="rounded-xl border border-accent-rose/30 bg-accent-rose/5 p-3 text-xs leading-5 text-ink-700 dark:text-ink-200">
                <p>{error}</p>
                <Link to="/contact" onClick={() => setOpen(false)} className="link-underline mt-1 inline-block font-semibold text-brand-600 dark:text-brand-300">
                  Contact DevTech instead
                </Link>
              </div>
            )}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                    className="min-h-10 rounded-full border border-white/70 bg-white/60 px-3 py-2 text-left text-xs font-medium text-ink-700 backdrop-blur-sm transition hover:border-brand-400 hover:bg-white/90 dark:border-white/15 dark:bg-white/5 dark:text-ink-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={submit} className="border-t border-white/60 p-3 dark:border-white/10">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    submit(event);
                  }
                }}
                maxLength={MAX_MESSAGE_LENGTH}
                rows={2}
                aria-label="Message the AI assistant"
                placeholder="Ask a question…"
                className="field min-h-11 flex-1 resize-none py-2.5 text-sm"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={sending || !draft.trim()}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send size={17} />
              </button>
            </div>
            <p className="mt-2 flex items-center gap-1 text-[10px] leading-4 text-ink-500 dark:text-ink-400">
              AI responses may be inaccurate. Don&apos;t share sensitive information.
            </p>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
        aria-expanded={open}
        className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-[80] inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-white shadow-lift transition hover:scale-105 hover:bg-brand-700 md:bottom-6 md:right-4"
      >
        {open ? <X size={20} /> : <Bot size={20} />}
      </button>
    </>
  );
}
