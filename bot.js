import { Telegraf } from "telegraf";

const Token = "8217902412:AAFvKZSQCvOyTMpVhcPRCLc7P1eedZTBxWw";
const bot = new Telegraf(Token);

const web_link = "https://lucky-bombolone-7d8941.netlify.app/";
bot.start((ctx) =>
  ctx.reply("Welcome to web app bot", {
    reply_markup: { keyboard: [[{ text: "Open Web App", web_app: {url: web_link} }]] },
  })
);

bot.launch();
