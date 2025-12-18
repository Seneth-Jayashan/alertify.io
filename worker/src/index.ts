import "dotenv/config"; // 🚨 MUST BE FIRST
import "./jobs/scrape.processor.ts";

console.log("🕷️ Scraper Worker started");
console.log("REDIS_HOST =", process.env.REDIS_HOST);
console.log("REDIS_PORT =", process.env.REDIS_PORT);
