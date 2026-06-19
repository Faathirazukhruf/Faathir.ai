import { useState, useRef, KeyboardEvent } from "react";
import { Send, Paperclip, Mic } from "lucide-react";

interface ComposerProps {
    onSend: (text: string) => void;
    isLoading: boolean;
}

export function Composer({ onSend, isLoading }: ComposerProps) {
    const [input, setInput] = useState("");
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleSend = () => {
        if (!input.trim() || isLoading) return;
        onSend(input);
        setInput("");
    };

    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto p-4">
            <div className="glass-card rounded-2xl flex items-end p-2 gap-2 focus-within:ring-1 focus-within:ring-primary/50 transition-all bg-black/40">
                <button className="p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-white/5 rounded-xl">
                    <Paperclip className="w-5 h-5" />
                </button>

                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask Faathir.ai anything..."
                    className="flex-1 bg-transparent border-none outline-none focus:ring-0 resize-none max-h-32 min-h-[44px] py-3 px-2 text-foreground placeholder:text-muted-foreground/70"
                    rows={1}
                    disabled={isLoading}
                />

                {input.trim() ? (
                    <button
                        onClick={handleSend}
                        disabled={isLoading}
                        className="p-2 bg-primary text-black rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_10px_var(--primary)]"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                ) : (
                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors hover:bg-white/5 rounded-xl">
                        <Mic className="w-5 h-5" />
                    </button>
                )}
            </div>
            <div className="text-center mt-2">
                <p className="text-[10px] text-muted-foreground/50">Faathir.ai can make mistakes. Verify important information.</p>
            </div>
        </div>
    );
}
