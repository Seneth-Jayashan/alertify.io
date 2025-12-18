import { Injectable } from "@nestjs/common";
import TelegramBot from "node-telegram-bot-api";

@Injectable()
export class TelegramService {
  private bot = new TelegramBot(
    process.env.TELEGRAM_BOT_TOKEN!,
    { polling: false },
  );

  async send(title: string, link: string) {
    await this.bot.sendMessage(
      process.env.TELEGRAM_CHAT_ID!,
      `🚨 *${title}*\n${link}`,
      { parse_mode: "Markdown" },
    );
  }
}
