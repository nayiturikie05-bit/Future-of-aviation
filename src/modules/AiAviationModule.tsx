import { useRef, useState } from "react";
import { Send, Trash2 } from "lucide-react";

type AiMode = "flight" | "maintenance" | "weather" | "passenger";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const MODES: Array<{
  id: AiMode;
  label: string;
  description: string;
  prompts: string[];
}> = [
  {
    id: "flight",
    label: "Flight Assistance",
    description: "Route planning concepts, great-circle distance, ICAO procedures & cruise efficiency.",
    prompts: [
      "Compare flying Kigali (KGL) to Paris (CDG) on a modern widebody vs a future supersonic jet.",
      "How does density altitude affect takeoff distance at Kigali (4,885 ft) on a hot afternoon?",
      "Explain ETOPS rules for twin-engine flights crossing oceans or remote corridors.",
    ],
  },
  {
    id: "maintenance",
    label: "Predictive Maintenance",
    description: "Turbine health trends, electric motor diagnostics, hydrogen safety & ATA chapters.",
    prompts: [
      "What sensor anomalies predict bearing wear early in an electric aircraft propulsion motor?",
      "Outline key inspection considerations for composite fuselage structures.",
      "What makes cryogenic liquid hydrogen tank valves challenging to maintain?",
    ],
  },
  {
    id: "weather",
    label: "Weather & Fuel Efficiency",
    description: "Jet streams, turbulence mitigation, icing risks & SAF fuel optimization.",
    prompts: [
      "How do dispatchers use jet stream tailwinds to cut fuel burn on transatlantic routes?",
      "What are the primary aviation hazards of convective thunderstorm activity?",
      "How much lifecycle carbon reduction can blended Sustainable Aviation Fuel deliver?",
    ],
  },
  {
    id: "passenger",
    label: "Passenger Assistant",
    description: "Smart airport journeys, digital boarding passes, baggage flow & eVTOL transfers.",
    prompts: [
      "How do biometric smart gates streamline international airport departures?",
      "What can passengers expect from an eVTOL rooftop air taxi transfer?",
      "Give 5 practical tips for choosing lower-emission commercial flights.",
    ],
  },
];

interface AiAviationModuleProps {
  languageName: string;
}

export function AiAviationModule({ languageName }: AiAviationModuleProps) {
  const [mode, setMode] = useState<AiMode>("flight");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  const sendMessage = async (textToSend?: string) => {
    const prompt = (textToSend ?? input).trim();
    if (!prompt || loading) return;

    setError(null);
    const userMsg: Message = { id: `u-${Date.now()}`, role: "user", text: prompt };
    const assistantId = `a-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setMessages([...nextHistory, { id: assistantId, role: "assistant", text: "" }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          mode,
          language: languageName,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        const errData = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || "Unable to reach the AI Aviation service.");
      }

      if (!response.body) {
        throw new Error("Streaming response unavailable.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const parts = buffer.split("\n\n");
        buffer = parts.pop() || "";

        for (const chunk of parts) {
          const line = chunk.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload) continue;
          const parsed = JSON.parse(payload) as {
            text?: string;
            error?: string;
            done?: boolean;
          };
          if (parsed.error) {
            throw new Error(parsed.error);
          }
          if (parsed.text) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, text: m.text + parsed.text } : m
              )
            );
            endRef.current?.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(msg);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId || m.text.length > 0));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#0284c7]">
            Artificial Intelligence Aviation
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#0b192c] mt-1">
            AI Aviation Assistant
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Ask real-time aviation questions across flight theory, predictive maintenance, weather efficiency, and smart airport travel. Replies in {languageName}.
          </p>
        </div>
        {messages.length > 0 && (
          <button
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0b192c] bg-white border border-slate-200 rounded-lg transition-colors self-start"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear chat
          </button>
        )}
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`text-left p-4 rounded-xl border transition-colors ${
              mode === m.id
                ? "bg-[#0b192c] text-white border-[#0b192c]"
                : "bg-white text-[#0b192c] border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="text-sm font-semibold">{m.label}</div>
            <p
              className={`text-xs mt-1 leading-relaxed ${
                mode === m.id ? "text-slate-300" : "text-slate-500"
              }`}
            >
              {m.description}
            </p>
          </button>
        ))}
      </div>

      {/* Chat Panel */}
      <div className="bg-white border border-slate-200 rounded-xl flex flex-col min-h-[460px] overflow-hidden">
        <div className="flex-1 p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[540px]">
          {messages.length === 0 ? (
            <div className="py-8 max-w-2xl mx-auto">
              <h2 className="text-base font-semibold text-[#0b192c]">
                {activeMode.label} — Suggested Prompts
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Educational guidance only; always consult certified flight dispatch and authorized aviation authorities for live operations.
              </p>
              <div className="grid grid-cols-1 gap-2.5 mt-5">
                {activeMode.prompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => void sendMessage(p)}
                    className="text-left px-4 py-3 text-sm text-slate-700 bg-slate-50 hover:bg-sky-50 hover:text-[#0b192c] border border-slate-200 rounded-lg transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#0b192c] text-white"
                      : "bg-slate-50 text-slate-800 border border-slate-200"
                  }`}
                >
                  {msg.text || (loading ? "Thinking..." : "")}
                </div>
              </div>
            ))
          )}
          <div ref={endRef} />
        </div>

        {error && (
          <div className="mx-5 mb-3 px-4 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            {error}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage();
          }}
          className="border-t border-slate-200 p-4 bg-slate-50/70 flex items-center gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${activeMode.label.toLowerCase()} anything...`}
            disabled={loading}
            className="flex-1 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-[#0b192c] focus:outline-none focus:border-[#0284c7] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#0284c7] text-white rounded-lg hover:bg-[#0369a1] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
