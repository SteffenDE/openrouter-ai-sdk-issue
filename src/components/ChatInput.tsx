import { useState, FormEvent, KeyboardEvent } from 'react';

interface ChatInputProps {
  status: 'submitted' | 'streaming' | 'ready' | 'error';
  onSubmit: (text: string) => void;
}

export default function ChatInput({ status, onSubmit }: ChatInputProps) {
  const [input, setInput] = useState('');

  const isDisabled = status === 'submitted' || status === 'streaming';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isDisabled) {
      onSubmit(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="chat-input-form">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        disabled={isDisabled}
        rows={1}
        className="chat-input"
      />
      <button type="submit" disabled={isDisabled || !input.trim()} className="chat-submit">
        Send
      </button>
    </form>
  );
}
