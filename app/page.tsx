import { ChatWindow } from "@/components/ChatWindow";

export default function Home() {
  return (
    <main className="h-screen w-full bg-background text-foreground overflow-hidden">
      <ChatWindow />
    </main>
  );
}
