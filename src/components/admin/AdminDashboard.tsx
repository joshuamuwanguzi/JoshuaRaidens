import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { storage, Conversation, ContactSubmission } from "../../services/storage";
import { Mail, Users, MessageSquare, Bell, BarChart3, Settings, LogOut, Search } from "lucide-react";

interface AdminDashboardProps {
  onClose: () => void;
}

const AdminDashboard = ({ onClose }: AdminDashboardProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'messages' | 'contacts' | 'analytics' | 'settings'>('overview');
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [notifications, setNotifications] = useState(storage.getNotifications());

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    setConversations(storage.getConversations());
    setContactSubmissions(storage.getContactSubmissions());
    setNotifications(storage.getNotifications());
  };

  const handleSendReply = () => {
    if (!selectedConversation || !replyMessage.trim()) return;

    const message = storage.saveMessage({
      from: 'Joshua Raidens',
      fromEmail: 'admin@joshuaraidens.com',
      to: selectedConversation.participantEmail,
      subject: 'Re: Your Message',
      content: replyMessage,
      threadId: selectedConversation.id,
      read: false,
      replied: true,
    });

    storage.addMessageToConversation(selectedConversation.id, message);
    setReplyMessage('');
    loadData();

    // In production, send actual email here
    alert('Reply sent successfully!');
  };

  const filteredConversations = conversations.filter(c =>
    c.participantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.participantEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    totalMessages: storage.getMessages().length,
    unreadMessages: storage.getMessages().filter(m => !m.read).length,
    totalContacts: contactSubmissions.length,
    pendingContacts: contactSubmissions.filter(c => c.status === 'pending').length,
    subscribers: storage.getNewsletterSubscribers().length,
    pageViews: storage.getAnalytics().views.reduce((sum, v) => sum + v.count, 0),
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex"
      style={{ backgroundColor: 'var(--bg-primary)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Sidebar */}
      <div className="w-64 border-r p-4 flex flex-col" style={{ borderColor: 'var(--border-light)' }}>
        <div className="mb-8">
          <h2 className="text-xl font-bold gradient-text">Admin Panel</h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Dashboard</p>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: 'overview', icon: BarChart3, label: 'Overview' },
            { id: 'messages', icon: MessageSquare, label: 'Messages', badge: stats.unreadMessages },
            { id: 'contacts', icon: Mail, label: 'Contacts', badge: stats.pendingContacts },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as typeof activeTab)}
              className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                activeTab === item.id ? 'glass-card' : 'hover:bg-bg-tertiary'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
                <span style={{ color: 'var(--text-primary)' }}>{item.label}</span>
              </div>
              {item.badge && item.badge > 0 && (
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--accent-primary)', color: 'white' }}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <button
          onClick={onClose}
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-bg-tertiary transition-colors mt-auto"
        >
          <LogOut className="w-5 h-5" style={{ color: 'var(--text-secondary)' }} />
          <span style={{ color: 'var(--text-primary)' }}>Exit Admin</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Dashboard Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Messages', value: stats.totalMessages, icon: MessageSquare },
                { label: 'Unread Messages', value: stats.unreadMessages, icon: Mail },
                { label: 'Contact Submissions', value: stats.totalContacts, icon: Users },
                { label: 'Newsletter Subscribers', value: stats.subscribers, icon: Bell },
              ].map((stat, index) => (
                <div key={index} className="glass-card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className="w-8 h-8" style={{ color: 'var(--accent-primary)' }} />
                    <span className="text-3xl font-bold gradient-text">{stat.value}</span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Recent Activity</h3>
              <div className="space-y-4">
                {notifications.slice(0, 5).map((notification) => (
                  <div key={notification.id} className="flex items-center gap-4 p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                    <div className={`w-2 h-2 rounded-full ${notification.read ? 'bg-bg-secondary' : 'bg-accent-primary'}`} />
                    <div className="flex-1">
                      <p className="font-medium" style={{ color: 'var(--text-primary)' }}>{notification.title}</p>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{notification.content}</p>
                    </div>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {new Date(notification.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Messages</h1>

            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg"
                  style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Conversations List */}
              <div className="lg:col-span-1 space-y-2">
                {filteredConversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv)}
                    className={`w-full p-4 rounded-lg text-left transition-colors ${
                      selectedConversation?.id === conv.id ? 'glass-card' : 'hover:bg-bg-tertiary'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{conv.participantName}</span>
                      {conv.unreadCount > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--accent-primary)', color: 'white' }}>
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>{conv.participantEmail}</p>
                    <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                      {new Date(conv.lastMessageAt).toLocaleDateString()}
                    </p>
                  </button>
                ))}
              </div>

              {/* Message Thread */}
              <div className="lg:col-span-2 glass-card p-6">
                {selectedConversation ? (
                  <div className="h-full flex flex-col">
                    <div className="border-b pb-4 mb-4" style={{ borderColor: 'var(--border-light)' }}>
                      <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {selectedConversation.participantName}
                      </h3>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{selectedConversation.participantEmail}</p>
                    </div>

                    <div className="flex-1 overflow-auto mb-4 space-y-4">
                      {selectedConversation.messages.map((message) => (
                        <div
                          key={message.id}
                          className={`p-4 rounded-lg ${message.fromEmail.includes('admin') ? 'ml-auto bg-accent-primary/20' : 'bg-bg-tertiary'}`}
                          style={{ maxWidth: '80%' }}
                        >
                          <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
                            {message.from} • {new Date(message.timestamp).toLocaleString()}
                          </p>
                          <p style={{ color: 'var(--text-primary)' }}>{message.content}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type your reply..."
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendReply()}
                        className="flex-1 px-4 py-3 rounded-lg"
                        style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
                      />
                      <button
                        onClick={handleSendReply}
                        className="px-6 py-3 rounded-lg font-medium"
                        style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--bg-primary)' }}
                      >
                        Send
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center" style={{ color: 'var(--text-muted)' }}>
                    Select a conversation to view messages
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contacts' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Contact Submissions</h1>

            <div className="glass-card overflow-hidden">
              <table className="w-full">
                <thead style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                  <tr>
                    <th className="p-4 text-left" style={{ color: 'var(--text-primary)' }}>Name</th>
                    <th className="p-4 text-left" style={{ color: 'var(--text-primary)' }}>Email</th>
                    <th className="p-4 text-left" style={{ color: 'var(--text-primary)' }}>Subject</th>
                    <th className="p-4 text-left" style={{ color: 'var(--text-primary)' }}>Status</th>
                    <th className="p-4 text-left" style={{ color: 'var(--text-primary)' }}>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {contactSubmissions.map((submission) => (
                    <tr key={submission.id} className="border-t" style={{ borderColor: 'var(--border-light)' }}>
                      <td className="p-4" style={{ color: 'var(--text-primary)' }}>{submission.name}</td>
                      <td className="p-4" style={{ color: 'var(--text-secondary)' }}>{submission.email}</td>
                      <td className="p-4" style={{ color: 'var(--text-secondary)' }}>{submission.subject}</td>
                      <td className="p-4">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          submission.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                          submission.status === 'reviewed' ? 'bg-blue-500/20 text-blue-500' :
                          'bg-green-500/20 text-green-500'
                        }`}>
                          {submission.status}
                        </span>
                      </td>
                      <td className="p-4" style={{ color: 'var(--text-muted)' }}>
                        {new Date(submission.timestamp).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Analytics</h1>
            
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Page Views</h3>
              <div className="space-y-4">
                {storage.getAnalytics().views.map((view, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                    <span style={{ color: 'var(--text-primary)' }}>{view.page}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-2xl font-bold gradient-text">{view.count}</span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        {new Date(view.lastViewed).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>Settings</h1>
            
            <div className="glass-card p-6 space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Admin Profile</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Manage your admin account settings</p>
              </div>
              
              <div className="flex items-center gap-4 p-4 rounded-lg" style={{ backgroundColor: 'var(--bg-tertiary)' }}>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-xl">
                  👤
                </div>
                <div>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Joshua Raidens</p>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>admin@joshuaraidens.com</p>
                </div>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-light)' }}>
                <button
                  onClick={() => {
                    if (confirm('Clear all data? This cannot be undone.')) {
                      storage.clearAll();
                      alert('All data cleared successfully');
                      loadData();
                    }
                  }}
                  className="px-4 py-2 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors"
                >
                  Clear All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AdminDashboard;
