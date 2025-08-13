const ONE_DAY_MINUTES = 1440;

export const sendDailyMessage = async (client) => {
    let guildToUse;
    client.guilds.cache.forEach(guild => {
        console.log(`Guild: ${guild.name}`);
        if (guild.name === process.env.GUILD_NAME) {
            console.log(`Found target guild: ${guild.name}`);
            guildToUse = guild;
        }
    });

    if (!guildToUse) return Promise.reject(new Error(`Guild with name ${process.env.GUILD_NAME} not found`));

    let channelToUse;
    guildToUse.channels.cache.forEach(channel => {
        console.log(`Channel: ${channel.name}`);
        if (channel.name === process.env.GUILD_CHANNEL) {
            channelToUse = channel;
        }
    });

    if (!channelToUse) return Promise.reject(new Error(`Channel with name ${process.env.GUILD_CHANNEL} not found`));

    const message = await channelToUse.send(process.env.DAILY_MESSAGE.replace('@developers', `<@&${process.env.DEVELOPERS_ROLE_ID}>`));

    message.startThread({
        name: `Daily - ${new Date().toLocaleString('es-ES', { day: 'numeric', month: 'long' })}`,
        reason: 'Daily discussion thread',
        autoArchiveDuration: ONE_DAY_MINUTES
    });
}