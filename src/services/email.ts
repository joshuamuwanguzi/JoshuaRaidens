// Email service for sending notifications and messages
// Uses EmailJS for frontend-only email sending

import emailjs from 'emailjs-com';

// EmailJS configuration - replace with your actual credentials
const EMAILJS_CONFIG = {
  serviceId: 'service_your_service_id', // Replace with your EmailJS service ID
  templateId: 'template_your_template_id', // Replace with your EmailJS template ID
  publicKey: 'your_public_key', // Replace with your EmailJS public key
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

export interface EmailParams {
  to_email: string;
  to_name: string;
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
  reply_to?: string;
}

export class EmailService {
  /**
   * Send contact form notification to admin
   */
  async sendContactNotification(params: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; messageId?: string; error?: string }> {
    try {
      // In production, replace with actual EmailJS call
      // For demo, we'll simulate success
      
      const templateParams = {
        to_email: 'admin@joshuaraidens.com',
        to_name: 'Joshua Raidens',
        from_name: params.name,
        from_email: params.email,
        subject: params.subject,
        message: params.message,
        reply_to: params.email,
      };

      // Uncomment below for actual EmailJS integration
      /*
      const result = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        templateParams
      );
      
      if (result.status === 200) {
        return { success: true, messageId: result.text };
      }
      */

      // Simulate successful send for demo
      console.log('Email would be sent:', templateParams);
      
      return {
        success: true,
        messageId: `demo_${Date.now()}`,
      };
    } catch (error) {
      console.error('Email send error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to send email',
      };
    }
  }

  /**
   * Send auto-reply to user who submitted contact form
   */
  async sendAutoReply(params: {
    to_email: string;
    to_name: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean }> {
    try {
      const templateParams = {
        to_email: params.to_email,
        to_name: params.to_name,
        from_name: 'Joshua Raidens',
        from_email: 'noreply@joshuaraidens.com',
        subject: params.subject,
        message: params.message,
      };

      // Uncomment for actual EmailJS integration
      /*
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        'template_auto_reply',
        templateParams
      );
      */

      console.log('Auto-reply would be sent:', templateParams);
      
      return { success: true };
    } catch (error) {
      console.error('Auto-reply error:', error);
      return { success: false };
    }
  }

  /**
   * Send newsletter confirmation email
   */
  async sendNewsletterConfirmation(email: string): Promise<{ success: boolean }> {
    try {
      const templateParams = {
        to_email: email,
        from_name: 'Joshua Raidens',
        subject: 'Confirm Your Subscription',
        message: 'Thank you for subscribing! Please confirm your email address.',
      };

      // Uncomment for actual EmailJS integration
      /*
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        'template_newsletter',
        templateParams
      );
      */

      console.log('Newsletter confirmation would be sent:', templateParams);
      
      return { success: true };
    } catch (error) {
      console.error('Newsletter confirmation error:', error);
      return { success: false };
    }
  }

  /**
   * Send message reply from admin to user
   */
  async sendMessageReply(params: {
    to_email: string;
    to_name: string;
    subject: string;
    message: string;
    threadId: string;
  }): Promise<{ success: boolean }> {
    try {
      const templateParams = {
        to_email: params.to_email,
        to_name: params.to_name,
        from_name: 'Joshua Raidens',
        from_email: 'joshua@joshuaraidens.com',
        subject: params.subject,
        message: params.message,
        thread_id: params.threadId,
      };

      // Uncomment for actual EmailJS integration
      /*
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        'template_message_reply',
        templateParams
      );
      */

      console.log('Message reply would be sent:', templateParams);
      
      return { success: true };
    } catch (error) {
      console.error('Message reply error:', error);
      return { success: false };
    }
  }
}

export const emailService = new EmailService();
export default emailService;
