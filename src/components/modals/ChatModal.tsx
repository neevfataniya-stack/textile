import React, { useState, useEffect } from 'react';
import { SupplierProfile, Message } from '../../types';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { X, Send, Building2, MapPin, CheckCheck, Paperclip } from 'lucide-react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  supplier: SupplierProfile | null;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, supplier }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && supplier) {
      // Fetch or seed conversation
      api.getMessages('conv-1')
        .then((res) => {
          if (res.success && res.messages.length > 0) {
            setMessages(res.messages);
          } else {
            // Initial greeting from mill
            setMessages([
              {
                id: 'init-msg',
                conversationId: 'conv-1',
                senderId: supplier.id,
                senderName: supplier.companyName,
                senderRole: 'SELLER',
                text: `Hello ${user?.name || 'there'}! Thank you for contacting ${supplier.companyName}. How can we assist your fabric or garment production requirement today?`,
                createdAt: new Date().toISOString(),
                read: true,
              },
            ]);
          }
        })
        .catch(() => {
          setMessages([
            {
              id: 'init-msg',
              conversationId: 'conv-1',
              senderId: supplier.id,
              senderName: supplier.companyName,
              senderRole: 'SELLER',
              text: `Hello! How can we assist your sourcing requirements from our mill?`,
              createdAt: new Date().toISOString(),
              read: true,
            },
          ]);
        });
    }
  }, [isOpen, supplier]);

  if (!isOpen || !supplier) return null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId: 'conv-1',
      senderId: user?.id || 'usr-buyer-1',
      senderName: user?.name || 'Buyer',
      senderRole: user?.role || 'BUYER',
      text,
      createdAt: new Date().toISOString(),
      read: true,
    };

    setMessages((prev) => [...prev, newMsg]);
    setText('');
    setLoading(true);

    try {
      await api.sendMessage('conv-1', { text: newMsg.text });
      // Simulate mill auto-reply
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: `msg-reply-${Date.now()}`,
            conversationId: 'conv-1',
            senderId: supplier.id,
            senderName: supplier.companyName,
            senderRole: 'SELLER',
            text: `Understood. Our export manager in ${supplier.city} has received your query and will share lab dips / price spec sheet shortly.`,
            createdAt: new Date().toISOString(),
            read: true,
          },
        ]);
        setLoading(false);
      }, 1200);
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        id="chat-modal-dialog"
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[600px] max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
              <img src={supplier.logo} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-tight">
                {supplier.companyName}
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {supplier.city}, {supplier.country}
                </span>
                <span>•</span>
                <span className="text-emerald-600 font-medium">Online (Avg {supplier.responseTime})</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 dark:bg-slate-900/50">
          {messages.map((m) => {
            const isMe = m.senderId === (user?.id || 'usr-buyer-1') || m.senderRole === 'BUYER';
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                    isMe
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-tl-none shadow-sm'
                  }`}
                >
                  <p>{m.text}</p>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 px-1">
                  {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })}
          {loading && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 italic">
              <span>{supplier.companyName} is typing...</span>
            </div>
          )}
        </div>

        {/* Input bar */}
        <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type message, inquiry or spec question..."
            className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white outline-none"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-2.5 rounded-xl transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
