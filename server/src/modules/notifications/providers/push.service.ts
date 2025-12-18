import { Injectable } from "@nestjs/common";
import * as admin from "firebase-admin";

@Injectable()
export class PushService {
  private enabled = false;

  constructor() {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;

    if (!raw) {
      console.warn("⚠️ Firebase Push disabled (no service account)");
      return;
    }

    try {
      const parsed = JSON.parse(raw);

      // 🔑 FIX: restore real newlines in private key
      parsed.private_key = parsed.private_key.replace(/\\n/g, "\n");

      admin.initializeApp({
        credential: admin.credential.cert(parsed),
      });

      this.enabled = true;
      console.log("✅ Firebase Push enabled");
    } catch (err) {
      console.error("❌ Invalid FIREBASE_SERVICE_ACCOUNT JSON");
      console.error(err);
    }
  }

  async send(title: string, link: string, tokens: string[]) {
    if (!this.enabled || tokens.length === 0) return;

    await admin.messaging().sendEachForMulticast({
      tokens,
      notification: {
        title,
        body: "New content detected",
      },
      data: { link },
    });
  }
}
