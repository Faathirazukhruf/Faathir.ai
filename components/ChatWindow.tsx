"use client";

import { useState, useEffect, useRef } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Composer } from "@/components/Composer";
import { MessageBubble, Message } from "@/components/MessageBubble";
import { getSessionId } from "@/lib/session";
import { sendWebhookMessage } from "@/lib/webhook";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, Bot } from "lucide-react";

const WELCOME_FEATURES = [
    { title: "Strategic Planning", desc: "Long-term goals & roadmaps" },
    { title: "Neural Coding", desc: "Advanced system architecture" },
    { title: "Data Synthesis", desc: "Complex pattern recognition" },
    { title: "Creative Logic", desc: "Innovative problem solving" },
];

export function ChatWindow() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [sessionId, setSessionId] = useState("");
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initialize session
        setSessionId(getSessionId());

        // Load persisted messages from localStorage
        const saved = localStorage.getItem("faathir-chat-history");
        if (saved) {
            try {
                setMessages(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load history", e);
            }
        }
    }, []);

    useEffect(() => {
        if (messages.length > 0) {
            localStorage.setItem("faathir-chat-history", JSON.stringify(messages));
            // Scroll to bottom
            setTimeout(() => {
                scrollRef.current?.scrollIntoView({ behavior: "smooth" });
            }, 100);
        }
    }, [messages]);

    const handleSend = async (text: string) => {
        const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
        setMessages(prev => [...prev, userMsg]);
        setIsLoading(true);

        try {
            const responseText = await sendWebhookMessage(text, sessionId);
            const aiMsg: Message = { id: crypto.randomUUID(), role: "assistant", content: responseText };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            console.error(error);
            const errorMsg: Message = { id: crypto.randomUUID(), role: "assistant", content: "I'm having trouble connecting to the neural network. Please try again." };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewChat = () => {
        setMessages([]);
        localStorage.removeItem("faathir-chat-history");
        setSidebarOpen(false);
    };

    return (
        <div className="flex h-screen overflow-hidden bg-background relative selection:bg-primary/30 selection:text-primary-foreground">
            {/* Dynamic Background Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] animate-glow" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 rounded-full blur-[120px] animation-reverse" />
            </div>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {sidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 z-40 md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 z-50 md:relative w-64 transform transition-transform duration-300 ease-in-out md:translate-x-0",
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <Sidebar onNewChat={handleNewChat} />
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col relative z-0 w-full">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center p-4 border-b border-white/10 glass min-h-[60px]">
                    <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground">
                        <Menu />
                    </button>
                    <span className="ml-2 font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Faathir.ai</span>
                </div>

                {/* Chat Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar scroll-smooth">
                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col justify-center items-center text-center max-w-4xl mx-auto animate-fade-in pt-10 md:pt-0">
                            <div className="w-24 h-24 mb-8 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.2)] animate-pulse">
                                <span className="text-4xl font-bold text-white tracking-tight">FA</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white drop-shadow-md">
                                Hello, I am Faathir.ai
                            </h1>
                            <p className="text-slate-400 text-lg mb-12 max-w-xl">
                                A next-generation neural interface for deep reasoning.
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                {WELCOME_FEATURES.map((feature, idx) => (
                                    <motion.button
                                        key={idx}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * idx }}
                                        onClick={() => handleSend(feature.desc)}
                                        className="glass-card p-4 rounded-xl text-left hover:bg-white/5 group border-white/5"
                                    >
                                        <h3 className="font-semibold text-primary mb-1 group-hover:text-primary/80 transition-colors">{feature.title}</h3>
                                        <p className="text-xs text-muted-foreground">{feature.desc}</p>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="py-4 space-y-4">
                            {messages.map((msg) => (
                                <MessageBubble key={msg.id} {...msg} />
                            ))}
                            {isLoading && (
                                <div className="flex gap-4 mb-6 max-w-3xl mx-auto w-full animate-pulse px-6">
                                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                                        <Bot className="w-5 h-5 text-secondary" />
                                    </div>
                                    <div className="flex gap-1 items-center h-10 px-4 glass rounded-2xl rounded-tl-sm">
                                        <span className="w-2 h-2 bg-secondary rounded-full animate-bounce [animation-delay:-0.3s]" />
                                        <span className="w-2 h-2 bg-secondary rounded-full animate-bounce [animation-delay:-0.15s]" />
                                        <span className="w-2 h-2 bg-secondary rounded-full animate-bounce" />
                                    </div>
                                </div>
                            )}
                            <div ref={scrollRef} />
                        </div>
                    )}
                </div>

                {/* Composer */}
                <div className="w-full relative bg-gradient-to-t from-background via-background to-transparent pt-10 pb-2">
                    <Composer onSend={handleSend} isLoading={isLoading} />
                </div>
            </div>
        </div>
    );
}
