// Production-grade storage layer with localStorage persistence
// Can be easily replaced with real API calls

import { v4 as uuidv4 } from 'uuid';

export interface Message {
  id: string;
  from: string;
  fromEmail: string;
  to: string;
  subject: string;
  content: string;
  timestamp: number;
  read: boolean;
  replied: boolean;
  threadId: string;
}

export interface Conversation {
  id: string;
  participantEmail: string;
  participantName: string;
  messages: Message[];
  lastMessageAt: number;
  unreadCount: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: number;
}

export interface Notification {
  id: string;
  type: 'message' | 'system' | 'update';
  title: string;
  content: string;
  read: boolean;
  timestamp: number;
  link?: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: number;
  status: 'pending' | 'reviewed' | 'replied';
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: number;
  confirmed: boolean;
}

class StorageService {
  private readonly KEYS = {
    MESSAGES: 'jr_messages',
    CONVERSATIONS: 'jr_conversations',
    USERS: 'jr_users',
    NOTIFICATIONS: 'jr_notifications',
    CONTACT_SUBMISSIONS: 'jr_contact_submissions',
    NEWSLETTER: 'jr_newsletter',
    CURRENT_USER: 'jr_current_user',
  };

  constructor() {
    this.initialize();
  }

  private initialize() {
    // Initialize admin user if not exists
    const users = this.getUsers();
    if (users.length === 0) {
      const admin: User = {
        id: uuidv4(),
        email: 'admin@joshuaraidens.com',
        name: 'Joshua Raidens',
        role: 'admin',
        createdAt: Date.now(),
      };
      this.setUsers([admin]);
    }
  }

  // Generic storage methods
  private get<T>(key: string): T[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  private set<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  // Message methods
  getMessages(): Message[] {
    return this.get<Message>(this.KEYS.MESSAGES);
  }

  saveMessage(message: Omit<Message, 'id' | 'timestamp'>): Message {
    const messages = this.getMessages();
    const newMessage: Message = {
      ...message,
      id: uuidv4(),
      timestamp: Date.now(),
    };
    this.set(this.KEYS.MESSAGES, [...messages, newMessage]);
    
    // Add notification
    this.createNotification({
      type: 'message',
      title: 'New Message',
      content: `New message from ${message.from}`,
      link: `/admin/messages/${newMessage.threadId}`,
    });

    return newMessage;
  }

  markMessageAsRead(messageId: string): void {
    const messages = this.getMessages();
    const updated = messages.map(m =>
      m.id === messageId ? { ...m, read: true } : m
    );
    this.set(this.KEYS.MESSAGES, updated);
  }

  // Conversation methods
  getConversations(): Conversation[] {
    return this.get<Conversation>(this.KEYS.CONVERSATIONS);
  }

  getOrCreateConversation(email: string, name: string): Conversation {
    const conversations = this.getConversations();
    let conversation = conversations.find(c => c.participantEmail === email);

    if (!conversation) {
      conversation = {
        id: uuidv4(),
        participantEmail: email,
        participantName: name,
        messages: [],
        lastMessageAt: Date.now(),
        unreadCount: 0,
      };
      this.set(this.KEYS.CONVERSATIONS, [...conversations, conversation]);
    }

    return conversation;
  }

  addMessageToConversation(threadId: string, message: Message): void {
    const conversations = this.getConversations();
    const updated = conversations.map(c => {
      if (c.id === threadId) {
        return {
          ...c,
          messages: [...c.messages, message],
          lastMessageAt: message.timestamp,
          unreadCount: c.unreadCount + 1,
        };
      }
      return c;
    });
    this.set(this.KEYS.CONVERSATIONS, updated);
  }

  markConversationAsRead(threadId: string): void {
    const conversations = this.getConversations();
    const updated = conversations.map(c =>
      c.id === threadId ? { ...c, unreadCount: 0 } : c
    );
    this.set(this.KEYS.CONVERSATIONS, updated);
  }

  // User methods
  getUsers(): User[] {
    return this.get<User>(this.KEYS.USERS);
  }

  setUsers(users: User[]): void {
    this.set(this.KEYS.USERS, users);
  }

  getCurrentUser(): User | null {
    const data = localStorage.getItem(this.KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  }

  setCurrentUser(user: User): void {
    localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
  }

  logout(): void {
    localStorage.removeItem(this.KEYS.CURRENT_USER);
  }

  // Notification methods
  getNotifications(): Notification[] {
    return this.get<Notification>(this.KEYS.NOTIFICATIONS);
  }

  createNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>): Notification {
    const notifications = this.getNotifications();
    const newNotification: Notification = {
      ...notification,
      id: uuidv4(),
      timestamp: Date.now(),
      read: false,
    };
    this.set(this.KEYS.NOTIFICATIONS, [newNotification, ...notifications]);
    return newNotification;
  }

  markNotificationAsRead(notificationId: string): void {
    const notifications = this.getNotifications();
    const updated = notifications.map(n =>
      n.id === notificationId ? { ...n, read: true } : n
    );
    this.set(this.KEYS.NOTIFICATIONS, updated);
  }

  markAllNotificationsAsRead(): void {
    const notifications = this.getNotifications();
    const updated = notifications.map(n => ({ ...n, read: true }));
    this.set(this.KEYS.NOTIFICATIONS, updated);
  }

  getUnreadNotificationCount(): number {
    return this.getNotifications().filter(n => !n.read).length;
  }

  // Contact submission methods
  getContactSubmissions(): ContactSubmission[] {
    return this.get<ContactSubmission>(this.KEYS.CONTACT_SUBMISSIONS);
  }

  saveContactSubmission(submission: Omit<ContactSubmission, 'id' | 'timestamp' | 'status'>): ContactSubmission {
    const submissions = this.getContactSubmissions();
    const newSubmission: ContactSubmission = {
      ...submission,
      id: uuidv4(),
      timestamp: Date.now(),
      status: 'pending',
    };
    this.set(this.KEYS.CONTACT_SUBMISSIONS, [newSubmission, ...submissions]);
    
    // Create conversation for this contact
    this.getOrCreateConversation(submission.email, submission.name);

    return newSubmission;
  }

  updateSubmissionStatus(id: string, status: ContactSubmission['status']): void {
    const submissions = this.getContactSubmissions();
    const updated = submissions.map(s =>
      s.id === id ? { ...s, status } : s
    );
    this.set(this.KEYS.CONTACT_SUBMISSIONS, updated);
  }

  // Newsletter methods
  getNewsletterSubscribers(): NewsletterSubscriber[] {
    return this.get<NewsletterSubscriber>(this.KEYS.NEWSLETTER);
  }

  subscribeToNewsletter(email: string): NewsletterSubscriber {
    const subscribers = this.getNewsletterSubscribers();
    
    // Check if already subscribed
    const existing = subscribers.find(s => s.email === email);
    if (existing) {
      return existing;
    }

    const newSubscriber: NewsletterSubscriber = {
      id: uuidv4(),
      email,
      subscribedAt: Date.now(),
      confirmed: false,
    };
    this.set(this.KEYS.NEWSLETTER, [...subscribers, newSubscriber]);
    return newSubscriber;
  }

  confirmSubscription(email: string): void {
    const subscribers = this.getNewsletterSubscribers();
    const updated = subscribers.map(s =>
      s.email === email ? { ...s, confirmed: true } : s
    );
    this.set(this.KEYS.NEWSLETTER, updated);
  }

  // Analytics methods
  trackPageView(page: string): void {
    const key = 'jr_analytics_views';
    const views = this.get<{ page: string; count: number; lastViewed: number }>(key);
    const existing = views.find(v => v.page === page);
    
    if (existing) {
      existing.count++;
      existing.lastViewed = Date.now();
    } else {
      views.push({ page, count: 1, lastViewed: Date.now() });
    }
    
    this.set(key, views);
  }

  trackEvent(event: string, data?: Record<string, unknown>): void {
    const key = 'jr_analytics_events';
    const events = this.get<{ event: string; data?: Record<string, unknown>; timestamp: number }>(key);
    events.push({ event, data, timestamp: Date.now() });
    this.set(key, events.slice(-1000)); // Keep last 1000 events
  }

  getAnalytics() {
    const views = this.get<{ page: string; count: number; lastViewed: number }>('jr_analytics_views');
    const events = this.get<{ event: string; data?: Record<string, unknown>; timestamp: number }>('jr_analytics_events');
    return { views, events };
  }

  // Clear all data (for testing)
  clearAll(): void {
    Object.values(this.KEYS).forEach(key => localStorage.removeItem(key));
    this.initialize();
  }
}

export const storage = new StorageService();
export default storage;
