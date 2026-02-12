const { Telegraf, Scenes, session } = require('telegraf');
const http = require('http');

// 1. Initialize Bot using Environment Variable
// On Render, you will add a variable named BOT_TOKEN with your API key
const bot = new Telegraf('8322687983:AAEM-7TCM-XFAxnZ1yljHaizbq8Aggl01MM');

const orderScene = new Scenes.WizardScene(
    'ORDER_SCENE_ID',
    (ctx) => {
        ctx.reply("«ՍԻՐՈ ԲԱՆԱՁԵՎ» փաթեթ \n\nԲացահայտեք N'ashion-ի տոնական հատուկ հավաքածուն՝ ստեղծված սիրո տոնի համար: \nԱրժեքը՝ 15.900 դրամ \n\nԽնդրում ենք գրել Ձեր Անուն Ազգանունը:");
        return ctx.wizard.next();
    },
    (ctx) => {
        ctx.wizard.state.userName = ctx.message.text;
        ctx.reply("Շնորհակալություն: Հիմա խնդրում ենք ուղարկել Ձեր հեռախոսահամարը:");
        return ctx.wizard.next();
    },
    async (ctx) => {
        ctx.wizard.state.phone = ctx.message.text;
        const name = ctx.wizard.state.userName;
        const phone = ctx.wizard.state.phone;

        await ctx.reply("Շնորհակալություն! Ձեր հայտը ընդունված է: Մենք կապ կհաստատենք Ձեզ հետ շատ շուտով:");

        // This sends the order details to YOU
        bot.telegram.sendMessage(process.env.ADMIN_CHAT_ID,
            `🚨 ՆՈՐ ՊԱՏՎԵՐ (N'ashion)\n\n👤 Անուն: ${name}\n📞 Հեռախոս: ${phone}\n🔗 User: @${ctx.from.username || 'No Username'}`
        );

        return ctx.scene.leave();
    }
);

const stage = new Scenes.Stage([orderScene]);
bot.use(session());
bot.use(stage.middleware());

bot.start((ctx) => {
    ctx.reply("Ողջույն! Բարի գալուստ N'ashion: Սեղմեք ներքևի կոճակը պատվիրելու համար:",
        { reply_markup: { keyboard: [[{ text: "🛍 Պատվիրել «ՍԻՐՈ ԲԱՆԱՁԵՎ»" }]], resize_keyboard: true } }
    );
});

bot.hears("🛍 Պատվիրել «ՍԻՐՈ ԲԱՆԱՁԵՎ»", (ctx) => ctx.scene.enter('ORDER_SCENE_ID'));

// Keep-Alive for Render
http.createServer((req, res) => { res.write('Bot is live'); res.end(); }).listen(process.env.PORT || 3000);

bot.launch();
console.log("N'ashion Bot is running...");