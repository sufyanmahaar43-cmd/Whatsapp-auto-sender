const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const express = require('express');
const pino = require('pino');
const app = express();
const port = process.env.PORT || 3000;

// Website Dashboard
app.get('/', (req, res) => {
    res.send('<h1>WhatsApp Bot is Online!</h1><p>Check Render Logs for Pairing Code.</p>');
});

app.listen(port, () => {
    console.log('Server is running on port ' + port);
});

async function startBot() {
    // Render par files save nahi hotin isliye ye basic setup hai
    const { state, saveCreds } = await useMultiFileAuthState('auth_session');
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        version,
        auth: state,
        printQRInTerminal: true,
        logger: pino({ level: 'fatal' }),
    });

    // Pairing Code Request (Logs mein nazar aaye ga)
    // Agar aap ko pairing code chahiye to yahan apna number likh dein 
    // console.log(await sock.requestPairingCode("923xxxxxxxxx"));

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async ({ messages }) => {
        const msg = messages[0];
        if (!msg.message || msg.key.fromMe) return;
        const from = msg.key.remoteJid;
        
        const replyMsg = "Assalam-o-Alaikum! Main abhi busy hoon. Tab tak hamari community join karein: https://chat.whatsapp.com/LrzjGDUtzKoGbr8mI3hfpU";
        
        await sock.sendMessage(from, { text: replyMsg });
    });
}

startBot().catch(err => console.log("Error: " + err));





































