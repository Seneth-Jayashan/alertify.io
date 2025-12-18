import { Injectable } from "@nestjs/common";
import { Resend } from "resend";

@Injectable()
export class EmailService {
  private resend?: Resend;
  private enabled = false;

  constructor() {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey || apiKey.trim().length === 0) {
      console.warn("⚠️ Email disabled (no RESEND_API_KEY)");
      return;
    }

    this.resend = new Resend(apiKey);
    this.enabled = true;

    console.log("✅ Email service enabled");
  }

  async send(title: string, link: string) {
    if (!this.enabled || !this.resend) return;

    await this.resend.emails.send({
      from: "Alertify <alerts@alertify.io>",
      to: ["user@example.com"], // later dynamic
      subject: title,
      html: `<p>New content detected:</p><a href="${link}">${link}</a>`,
    });
  }
}
