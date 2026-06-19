export function getSessionId(): string {
    if (typeof window === "undefined") return "";
    let sessionId = localStorage.getItem("faathir-session-id");
    if (!sessionId) {
        sessionId = `faathir-session-${crypto.randomUUID()}`;
        localStorage.setItem("faathir-session-id", sessionId);
    }
    return sessionId;
}

export function resetSession(): string {
    if (typeof window === "undefined") return "";
    const newId = `faathir-session-${crypto.randomUUID()}`;
    localStorage.setItem("faathir-session-id", newId);
    return newId;
}
