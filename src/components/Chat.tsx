import { useChat } from '@ai-sdk/react';
import { convertToModelMessages, streamText } from 'ai';
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import ChatInput from './ChatInput';

const openrouter = createOpenRouter({
  apiKey: "REPLACE_ME",
});

export default function Chat() {
  const { error, status, sendMessage, messages, regenerate, stop } = useChat({
    transport: {
      sendMessages: async ({ messages, abortSignal }) => {
        const result = streamText({
          model: openrouter('google/gemini-3-pro-preview'),
          messages: convertToModelMessages(messages),
          abortSignal,
        });

        return result.toUIMessageStream();
      },

      reconnectToStream: async () => {
        throw new Error('Not implemented');
      },
    },
  });

  return (
    <div className="chat-container">
      <div className="chat-main">
        <div className="chat-messages">
          {messages.map((m) => (
            <div key={m.id} className={`message ${m.role}`}>
              <div className="message-role">{m.role === 'user' ? 'You' : 'AI'}</div>
              <div className="message-content">
                {m.parts.map((part, i) => {
                  if (part.type === 'text') {
                    return <span key={i}>{part.text}</span>;
                  }
                  return null;
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="chat-raw">
          <div className="raw-header">Raw UI Messages</div>
          <pre className="raw-content">{JSON.stringify(messages, null, 2)}</pre>
        </div>
      </div>

      {(status === 'submitted' || status === 'streaming') && (
        <div className="chat-status">
          {status === 'submitted' && <div className="loading">Loading...</div>}
          <button type="button" className="stop-button" onClick={stop}>
            Stop
          </button>
        </div>
      )}

      {error && (
        <div className="chat-error">
          <div className="error-message">An error occurred: {error.message}</div>
          <button type="button" className="retry-button" onClick={() => regenerate()}>
            Retry
          </button>
        </div>
      )}

      <ChatInput status={status} onSubmit={(text) => sendMessage({ text })} />
    </div>
  );
}
