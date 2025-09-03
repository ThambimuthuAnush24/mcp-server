import nodemailer from 'nodemailer';
import type { TransportOptions, Transporter, SentMessageInfo } from 'nodemailer';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Create a transporter with the email service configuration
const transporter: Transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/**
 * Send an email with the specified recipient, subject, and body
 * 
 * @param to - Recipient email address
 * @param subject - Email subject
 * @param body - Email body content
 * @returns Promise that resolves when the email is sent
 */
export async function sendEmail(to: string, subject: string, body: string): Promise<void> {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Email credentials not configured. Please set EMAIL_USER and EMAIL_PASS in your .env file.');
  }

  // Create mail options object
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text: body,
    html: body.replace(/\n/g, '<br>')
  };

  // Send the email
  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (error: Error | null, info: SentMessageInfo) => {
      if (error) {
        console.error('Error sending email:', error);
        reject(error);
      } else {
        console.log('Email sent:', info.response);
        resolve();
      }
    });
  });
}
