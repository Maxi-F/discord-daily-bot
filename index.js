import { Client, Events, GatewayIntentBits } from 'discord.js'
import 'dotenv/config'
import { sendDailyMessage } from './sendDailyMessage.js';
import { CronJob } from 'cron';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const UTC_OFFSET = -180;

client.once(Events.ClientReady, async readyClient => {
    console.log(`Ready! Logged in as ${readyClient.user.tag}`);

    const job = new CronJob(
	    process.env.CRON_TIME, // cronTime
	    () => sendDailyMessage(readyClient).catch(console.error), // onTick
	    null,
	    true,
	    null,
	    null,
	    null,
	    UTC_OFFSET
    );
});

// Log in to Discord with your client's token
await client.login(process.env.BOT_TOKEN);
