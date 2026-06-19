import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
}

export function MessageBubble({ role, content }: Message) {
    const isUser = role === "user";

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={cn(
                "flex gap-4 mb-6 max-w-3xl mx-auto w-full",
                isUser ? "flex-row-reverse" : "flex-row"
            )}
        >
            <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                isUser ? "bg-primary/20 text-primary border border-primary/30" : "bg-secondary/20 text-secondary border border-secondary/30"
            )}>
                {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>

            <div className={cn(
                "glass-card px-6 py-4 rounded-2xl max-w-[80%] shadow-md",
                isUser ? "rounded-tr-sm border-primary/20 bg-primary/5 text-primary-foreground/90" : "rounded-tl-sm border-secondary/20 bg-secondary/5 text-foreground"
            )}>
                <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">
                    {content}
                </p>
            </div>
        </motion.div>
    );
}
