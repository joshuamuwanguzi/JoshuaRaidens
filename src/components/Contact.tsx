import { motion } from "framer-motion";
import { useState } from "react";
import { container, item } from "../utils/animations";
import { Mail, MessageCircle, Link as LinkIcon, Send, CheckCircle, AlertCircle } from "lucide-react";
import { storage } from "../services/storage";
import { emailService } from "../services/email";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const contactLinks = [
    { name: "Email", href: "mailto:joshua@joshuaraidens.com", icon: Mail, color: "#8b5cf6" },
    { name: "WhatsApp", href: "https://wa.me/1234567890", icon: MessageCircle, color: "#10b981" },
    { name: "GitHub", href: "https://github.com/joshuaraidens", icon: LinkIcon, color: "#06b6d4" },
    { name: "LinkedIn", href: "https://linkedin.com/in/joshuaraidens", icon: LinkIcon, color: "#3b82f6" }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setSubmitMessage('Please fill in all required fields');
      setIsSubmitting(false);
      return;
    }

    try {
      // Save to database
      storage.saveContactSubmission({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'Contact Form Submission',
        message: formData.message,
      });

      // Send email notification
      const emailResult = await emailService.sendContactNotification({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || 'Contact Form Submission',
        message: formData.message,
      });

      if (emailResult.success) {
        // Send auto-reply to user
        await emailService.sendAutoReply({
          to_email: formData.email,
          to_name: formData.name,
          subject: 'Thank you for contacting me',
          message: `Hi ${formData.name},\n\nThank you for reaching out! I've received your message and will get back to you as soon as possible.\n\nBest regards,\nJoshua Raidens`,
        });

        setSubmitStatus('success');
        setSubmitMessage('Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Failed to send email');
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('Failed to send message. Please try again or contact me directly via email.');
      console.error('Contact form error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Get In Touch
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Let's Build Something </span>
            <span className="gradient-text">Meaningful</span>
          </motion.h2>
          <motion.p
            className="mt-6 text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
            variants={item}
          >
            I'm always open to new opportunities, collaborations, and interesting conversations.
            Let's create something amazing together.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16"
          variants={container}
        >
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card p-6 flex flex-col items-center gap-4 text-center group"
              variants={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ backgroundColor: 'var(--bg-tertiary)' }}
                whileHover={{ rotate: [0, -10, 10, 0] }}
              >
                <link.icon className="w-8 h-8" style={{ color: link.color }} />
              </motion.div>
              <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{link.name}</span>
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className="glass-card p-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {submitStatus === 'success' && (
            <motion.div
              className="mb-6 p-4 rounded-lg flex items-center gap-3"
              style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircle className="w-5 h-5" style={{ color: '#10b981' }} />
              <span style={{ color: '#10b981' }}>{submitMessage}</span>
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              className="mb-6 p-4 rounded-lg flex items-center gap-3"
              style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <AlertCircle className="w-5 h-5" style={{ color: '#ef4444' }} />
              <span style={{ color: '#ef4444' }}>{submitMessage}</span>
            </motion.div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl focus:outline-none transition-colors"
                  style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl focus:outline-none transition-colors"
                  style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition-colors"
                style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}
                placeholder="What's this about?"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Message *</label>
              <textarea
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl focus:outline-none transition-colors resize-none"
                style={{ backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'var(--text-primary)' }}
                placeholder="Tell me about your project..."
                required
              />
            </div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))', color: 'var(--bg-primary)' }}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-bg-primary border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        <motion.div
          className="mt-16 pt-8 border-t text-center"
          style={{ borderColor: 'var(--border-light)' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Joshua Raidens. All rights reserved.
          </p>
          <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
            Built with React, TypeScript, Framer Motion & TailwindCSS
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
