import { motion } from "framer-motion";
import { useState } from "react";
import { container, item } from "../utils/animations";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";
import { storage } from "../services/storage";
import { emailService } from "../services/email";

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    try {
      const subscriber = storage.subscribeToNewsletter(email);
      
      if (subscriber) {
        await emailService.sendNewsletterConfirmation(email);
        setStatus('success');
        setMessage('Thank you for subscribing! Please check your email to confirm.');
        setEmail('');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Failed to subscribe. Please try again.');
      console.error('Newsletter error:', error);
    }
  };

  return (
    <section id="newsletter" className="section-padding relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container-narrow">
        <motion.div
          className="glass-card p-8 md:p-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.div
            className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
            variants={item}
          >
            <Mail className="w-8 h-8 text-white" />
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: 'var(--text-primary)' }}
            variants={item}
          >
            Stay Updated
          </motion.h2>

          <motion.p
            className="text-lg mb-8 max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
            variants={item}
          >
            Subscribe to my newsletter for the latest updates on projects, tutorials, and insights from the world of development and music.
          </motion.p>

          {status === 'success' && (
            <motion.div
              className="mb-6 p-4 rounded-lg flex items-center justify-center gap-3"
              style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} />
              <span style={{ color: '#10b981' }}>{message}</span>
            </motion.div>
          )}

          {status === 'error' && (
            <motion.div
              className="mb-6 p-4 rounded-lg flex items-center justify-center gap-3"
              style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle className="w-5 h-5" style={{ color: '#ef4444' }} />
              <span style={{ color: '#ef4444' }}>{message}</span>
            </motion.div>
          )}

          <motion.form
            className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto"
            onSubmit={handleSubscribe}
            variants={container}
          >
            <motion.input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl focus:outline-none"
              style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)', border: '1px solid var(--border-light)' }}
              variants={item}
            />
            <motion.button
              type="submit"
              className="px-8 py-4 rounded-xl font-medium"
              style={{ background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))', color: 'var(--bg-primary)' }}
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Subscribe
            </motion.button>
          </motion.form>

          <motion.p
            className="mt-6 text-sm"
            style={{ color: 'var(--text-muted)' }}
            variants={item}
          >
            No spam. Unsubscribe anytime.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
