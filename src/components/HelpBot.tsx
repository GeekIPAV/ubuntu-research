import { useState, useEffect, useRef } from "react";
import { MessageCircleQuestion, X, Send, Loader2 } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import ReactMarkdown from "react-markdown";

const WELCOME_PT = `👋 **Bem-vindo à Ubuntu Research!**

Aqui tens um guia rápido:

📚 **Publicações** — Explora artigos científicos revistos por pares.

🎓 **E-Learning** — Inscreve-te em cursos, acompanha o teu progresso e obtém certificados.

📅 **Agenda** — Consulta eventos e conferências.

🌍 **Rede** — Descobre a nossa presença em África, Europa, Ásia e Américas.

🏛️ **Academia** — Conhece a missão, valores e equipa.

💡 Pergunta-me o que quiseres sobre a plataforma!`;

const WELCOME_EN = `👋 **Welcome to Ubuntu Research!**

Here's a quick guide:

📚 **Publications** — Explore peer-reviewed scientific articles.

🎓 **E-Learning** — Enroll in courses, track your progress and earn certificates.

📅 **Agenda** — Browse events and conferences.

🌍 **Network** — Discover our presence across Africa, Europe, Asia and the Americas.

🏛️ **Academy** — Learn about our mission, values and team.

💡 Ask me anything about the platform!`;

const BOT_SEEN_KEY = "ubuntu_helpbot_seen";
const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat-help`;

type Msg = { role: "bot" | "user"; text: string };

export function HelpBot() {
  const { lang, tx } = useI18n();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = localStorage.getItem(BOT_SEEN_KEY);
    if (!seen) {
      const timer = setTimeout(() => {
        setOpen(true);
        localStorage.setItem(BOT_SEEN_KEY, "1");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "bot", text: lang === "pt" ? WELCOME_PT : WELCOME_EN }]);
    }
  }, [open, lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setIsLoading(true);

    // Build conversation history for the AI (skip welcome message)
    const history = messages
      .slice(1) // skip welcome
      .map((m) => ({
        role: m.role === "user" ? "user" as const : "assistant" as const,
        content: m.text,
      }));
    history.push({ role: "user", content: userMsg });

    let assistantText = "";

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: history, lang }),
      });

      if (!resp.ok || !resp.body) {
        throw new Error("Failed");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      // Add empty bot message
      setMessages((prev) => [...prev, { role: "bot", text: "" }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIndex);
          buffer = buffer.slice(newlineIndex + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              assistantText += content;
              const snapshot = assistantText;
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { role: "bot", text: snapshot };
                return copy;
              });
            }
          } catch {
            buffer = line + "\n" + buffer;
            break;
          }
        }
      }
    } catch {
      const fallback = tx(
        "Desculpa, não consegui processar a tua pergunta. Tenta novamente.",
        "Sorry, I couldn't process your question. Please try again."
      );
      if (!assistantText) {
        setMessages((prev) => [...prev, { role: "bot", text: fallback }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 group"
          aria-label="Help"
        >
          <MessageCircleQuestion className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[340px] max-h-[480px] rounded-xl border border-border bg-background shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
          <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground shrink-0">
            <span className="text-sm font-semibold">{tx("Assistente IA", "AI Assistant")}</span>
            <button onClick={() => setOpen(false)} className="hover:opacity-80">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {msg.role === "bot" ? (
                    <div className="prose prose-xs dark:prose-invert [&_p]:my-1 [&_strong]:text-inherit">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  ) : (
                    msg.text
                  )}
                </div>
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-3 py-2">
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border p-2 flex gap-2 shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={tx("Faz uma pergunta...", "Ask a question...")}
              className="flex-1 text-xs bg-muted/50 rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-primary"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="w-8 h-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
