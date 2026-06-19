const WEBHOOK_URL = "https://aidipateam.app.n8n.cloud/webhook/1964435b-23f7-46de-9dd2-c4deb0ff72ce";

export async function sendWebhookMessage(message: string, sessionId: string): Promise<string> {
    try {
        const res = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message, sessionId }),
        });

        if (!res.ok) {
            throw new Error(`Webhook error: ${res.statusText}`);
        }

        const data = await res.json();
        // Normalize response: check for message, output, response, or fallback to string
        const reply = data.message || data.output || data.response || (typeof data === 'string' ? data : JSON.stringify(data));
        return reply;
    } catch (error) {
        console.error("Webhook failed:", error);
        throw error;
    }
}
