import { MessageSquare, Plus, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
    onNewChat: () => void;
    className?: string;
}

export function Sidebar({ onNewChat, className }: SidebarProps) {
    return (
        <div className={cn("flex flex-col h-full glass border-r border-border w-64 p-4", className)}>
            <div className="flex items-center gap-2 mb-8 px-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.3)]">
                    <span className="font-bold text-white text-lg tracking-tight">FA</span>
                </div>
                <span className="font-bold text-xl tracking-wide text-white drop-shadow-md">
                    Faathir.ai
                </span>
            </div>

            <button
                onClick={onNewChat}
                className="flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all mb-6 group"
            >
                <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                <span className="font-medium">New Chat</span>
            </button>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-2">Recent</h3>
                {/* Dummy items */}
                {[1, 2, 3].map((i) => (
                    <button key={i} className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-left text-muted-foreground hover:text-foreground transition-colors group">
                        <MessageSquare className="w-4 h-4 text-cyan-400/70 group-hover:text-cyan-400 transition-colors" />
                        <span className="truncate">Conversation {i}</span>
                    </button>
                ))}
            </div>

            <div className="mt-auto pt-4 border-t border-border">
                <button className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-white/5 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                </button>
            </div>
        </div>
    );
}
