import { useState, useEffect } from "react";
import { MessageCircleQuestion, X, Send } from "lucide-react";
import { useI18n } from "@/hooks/use-i18n";
import ReactMarkdown from "react-markdown";

const WELCOME_PT = `👋 **Bem-vindo à Ubuntu Research!**

Aqui tens um guia rápido:

📚 **Publicações** — Explora artigos científicos revistos por pares.

🎓 **E-Learning** — Inscreve-te em cursos, acompanha o teu progresso e obtém certificados.

📅 **Agenda** — Consulta eventos e conferências.

🌍 **Rede** — Descobre a nossa presença em África, Europa, Ásia e Américas.

🏛️ **Academia** — Conhece a missão, valores e equipa.

💡 Usa a **pesquisa global** no topo para encontrar qualquer conteúdo rapidamente.

Tens alguma dúvida? Escreve aqui!`;

const WELCOME_EN = `👋 **Welcome to Ubuntu Research!**

Here's a quick guide:

📚 **Publications** — Explore peer-reviewed scientific articles.

🎓 **E-Learning** — Enroll in courses, track your progress and earn certificates.

📅 **Agenda** — Browse events and conferences.

🌍 **Network** — Discover our presence across Africa, Europe, Asia and the Americas.

🏛️ **Academy** — Learn about our mission, values and team.

💡 Use the **global search** at the top to find any content quickly.

Have a question? Type it here!`;

const BOT_SEEN_KEY = "ubuntu_helpbot_seen";

export function HelpBot() {
  const { lang, tx } = useI18n();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([]);
  const [input, setInput] = useState("");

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

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: tx(
            "Obrigado pela mensagem! De momento sou um assistente básico. Para questões específicas, contacta a equipa através da página de contacto.",
            "Thanks for your message! I'm a basic assistant for now. For specific questions, please reach out to the team via the contact page."
          ),
        },
      ]);
    }, 800);
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
          aria-label="Help"
        >
          <MessageCircleQuestion className="w-6 h-6" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[340px] max-h-[480px] rounded-xl border border-border bg-background shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground shrink-0">
            <span className="text-sm font-semibold">{tx("Assistente", "Assistant")}</span>
            <button onClick={() => setOpen(false)} className="hover:opacity-80">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-0">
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
          </div>

          {/* Input */}
          <div className="border-t border-border p-2 flex gap-2 shrink-0">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={tx("Escreve uma mensagem...", "Type a message...")}
              className="flex-1 text-xs bg-muted/50 rounded-md px-3 py-2 outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={handleSend}
              className="w-8 h-8 rounded-md bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
