import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { storage, Message } from "../services/storage";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !conversationId) {
      // Get or create conversation for this user
      const user = storage.getCurrentUser();
      if (user) {
        const conv = storage.getOrCreateConversation(user.email, user.name);
        setConversationId(conv.id);
        setMessages(conv.messages);
      }
    }
  }, [isOpen, conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = () => {
    if (!message.trim() || !conversationId) return;

    const user = storage.getCurrentUser();
    if (!user) return;

    const newMessage = storage.saveMessage({
      from: user.name,
      fromEmail: user.email,
      to: 'admin@joshuaraidens.com',
      subject: 'Chat Message',
      content: message,
      threadId: conversationId,
      read: false,
      replied: false,
    });

    storage.addMessageToConversation(conversationId, newMessage);
    setMessages([...messages, newMessage]);
    setMessage('');

    // Simulate auto-reply after 2 seconds
    setTimeout(() => {
      const replyMessage = storage.saveMessage({
        from: 'Joshua Raidens',
        fromEmail: 'admin@joshuaraidens.com',
        to: user.email,
        subject: 'Re: Chat Message',
        content: 'Thanks for your message! I will get back to you shortly.',
        threadId: conversationId,
        read: false,
        replied: true,
      });

      storage.addMessageToConversation(conversationId, replyMessage);
      setMessages(prev => [...prev, replyMessage]);
    }, 2000);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        className="fixed bottom-24 right-8 z-40 w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-44 right-8 z-40 w-80 md:w-96 glass-card flex flex-col"
            style={{ maxHeight: '500px', height: 'calc(100vh - 300px)' }}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-light)' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>Chat with Joshua</h3>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Usually responds within minutes</p>
                </div>
              </div>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-bg-tertiary transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
              </motion.button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-8" style={{ color: 'var(--text-muted)' }}>
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">Start a conversation</p>
                  <p className="text-xs mt-1">Ask me anything!</p>
                </div>
              ) : (
                messages.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    className={`p-3 rounded-lg max-w-[80%] ${
                      msg.fromEmail.includes('admin') ? 'ml-auto' : ''
                    }`}
                    style={{
                      backgroundColor: msg.fromEmail.includes('admin') ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                      color: msg.fromEmail.includes('admin') ? 'white' : 'var(--text-primary)',
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className="text-xs mt-1 opacity-70">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </motion.div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t" style={{ borderColor: 'var(--border-light)' }}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 rounded-lg focus:outline-none"
                  style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                />
                <motion.button
                  onClick={handleSend}
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-primary)' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
