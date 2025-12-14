import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private transporter: nodemailer.Transporter;

  constructor() {
    // 🔧 CONFIG: For Dev, we can use Ethereal (Fake Inbox) or Gmail
    // If you want to use Gmail:
    // service: 'gmail', auth: { user: 'you@gmail.com', pass: 'your-app-password' }
    
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      auth: {
        user: 'sjaycreation01@gmail.com', // Replace with real or generated creds
        pass: 'xqrh flcn ayre waio'
      }
    });
  }

  async sendAlert(email: string, url: string, preview: string) {
    this.logger.log(`📧 Sending email to ${email} for ${url}`);

    try {
      const info = await this.transporter.sendMail({
        from: '"Alertify Bot" <no-reply@alertify.io>',
        to: email,
        subject: `🔔 Change Detected: ${url}`,
        html: `
          <h1>Change Detected!</h1>
          <p>We found a change on <b>${url}</b>.</p>
          <p>Check your dashboard to see the details.</p>
          <br />
          <a href="${url}">Visit Website</a>
        `,
      });

      this.logger.log(`✅ Email sent: ${info.messageId}`);
      // If using Ethereal, this URL lets you view the fake email
      this.logger.log(`🔗 Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
    } catch (error) {
      this.logger.error(`❌ Failed to send email: ${error}`);
    }
  }
}