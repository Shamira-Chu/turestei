import React, { useState } from 'react';
import { enviarAoTuristei } from '../chatbot';

const ChatBot: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ from: 'user' | 'bot'; text: string }[]>([
    { from: 'bot', text: 'Olá! Eu sou o Assistente Turistei. Posso te ajudar a encontrar lugares, tirar dúvidas ou dar dicas sobre a vizinhança. Como posso ajudar?' }
  ]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages((msgs) => [...msgs, { from: 'user', text: input }]);
    setLoading(true);
    setInput('');
    try {
      const resposta = await enviarAoTuristei(input);
      setMessages((msgs) => [...msgs, { from: 'bot', text: resposta }]);
    } catch {
      setMessages((msgs) => [...msgs, { from: 'bot', text: 'Erro ao responder.' }]);
    }
    setLoading(false);
  };

  return (
    <div>
      {/* Botão flutuante */}
      <button
        className="fixed bottom-6 right-6 z-50 bg-brand-primary text-white rounded-full shadow-lg w-16 h-16 flex items-center justify-center text-3xl hover:bg-brand-dark transition border-4 border-white"
        onClick={() => setOpen((o) => !o)}
        aria-label="Abrir chat bot"
        style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}
      >
        💬
      </button>
      {/* Janela do chat */}
      {open && (
        <div className="fixed bottom-28 right-8 z-50 w-96 max-w-[98vw] bg-white rounded-2xl shadow-2xl border border-black/10 flex flex-col overflow-hidden animate-fade-in" style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.18)' }}>
          <div className="p-4 border-b font-bold text-brand-primary text-lg flex items-center justify-between">
            Assistente Turistei
            <button
              className="ml-2 text-zinc-400 hover:text-brand-primary text-xl font-bold rounded transition focus:outline-none focus:ring-2 focus:ring-brand-primary"
              onClick={() => setOpen(false)}
              aria-label="Fechar chat bot"
            >
              ×
            </button>
          </div>
          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-112 text-base">
            {messages.map((msg, i) => (
              <div key={i} className={msg.from === 'user' ? 'text-right' : 'text-left'}>
                <span className={msg.from === 'user' ? 'bg-brand-primary text-white rounded-lg px-4 py-2 inline-block' : 'bg-zinc-100 text-zinc-700 rounded-lg px-4 py-2 inline-block'}>
                  {msg.text}
                </span>
              </div>
            ))}
            {loading && <div className="text-zinc-400">Digitando...</div>}
          </div>
          <div className="p-3 border-t flex gap-2 bg-zinc-50">
            <input
              className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-brand-primary text-base"
              type="text"
              placeholder="Digite sua mensagem..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
              disabled={loading}
            />
            <button
              className="bg-brand-primary text-white px-5 py-2 rounded-lg font-bold disabled:opacity-50 text-base"
              onClick={handleSend}
              disabled={loading || !input.trim()}
            >
              Enviar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;
