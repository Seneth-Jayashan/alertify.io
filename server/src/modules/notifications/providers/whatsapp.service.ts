import { Injectable } from "@nestjs/common";
import makeWASocket, {
  useMultiFileAuthState,
} from "@whiskeysockets/baileys";

@Injectable()
export class WhatsAppService {
  private sock: any;

  constructor() {
    this.init();
  }

  async init() {
    const { state, saveCreds } =
      await useMultiFileAuthState("wa_auth");

    this.sock = makeWASocket({
      auth: state,
      printQRInTerminal: true,
    });

    this.sock.ev.on("creds.update", saveCreds);
  }

  async send(title: string, link: string) {
    await this.sock.sendMessage(
      process.env.WHATSAPP_NUMBER!,
      {
        text: `🚨 ${title}\n${link}`,
      },
    );
  }
}
