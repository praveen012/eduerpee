import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mic, MicOff, Send, Volume2, VolumeX, X, MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { useLocalizedContent } from "@/data/useLocalizedContent";
import { contactInfo } from "@/data/content";
import { solutionDetailsEn, solutionDetailsHi } from "@/data/solutionDetails";
import { trackEvent } from "@/utils/analytics";
import { answer, ui, type Knowledge, type Lang, type Reply } from "./brain";

interface Msg {
  from: "bot" | "user";
  text: string;
  links?: Reply["links"];
  chips?: string[];
  wa?: boolean;
}

type Step = "chat" | "name" | "phone" | "need" | "city" | "message" | "done";

interface Lead {
  name: string;
  phone: string;
  need: string;
  city: string;
  message: string;
}

const WA_NUMBER = contactInfo.phone.replace(/\D/g, "");
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
const hasDevanagari = (s: string) => /[\u0900-\u097F]/.test(s);

const L = {
  en: {
    title: "EduErpee Assistant",
    sub: "Ask about our software & services",
    placeholder: "Type your question…",
    send: "Send",
    close: "Close chat",
    mic: "Speak",
    micStop: "Stop listening",
    speakOn: "Read replies aloud: on",
    speakOff: "Read replies aloud: off",
    listening: "Listening…",
    open: "Chat with us",
    consent:
      "To pass your enquiry to our team I'll ask for your name, phone and requirement. They are used only to contact you about your enquiry (see Privacy Policy). Say \"cancel\" any time to stop.",
    askName: "May I have your name?",
    askPhone: "Thanks! Your phone number (WhatsApp preferred)?",
    badPhone: "That doesn't look like a valid phone number. Please enter 10 digits (you can add +91).",
    askNeed: "What do you need? (for example: School ERP, website, mobile app, hospital software…)",
    askCity: "Which city / location are you in?",
    askMsg: "Anything else you'd like us to know? (type \"skip\" to continue)",
    cancelled: "No problem, I've cancelled that. Ask me anything else.",
    skip: ["skip", "no", "nahi", "nahin", "none", "नहीं", "स्किप"],
    cancel: ["cancel", "stop", "exit", "band", "रद्द", "बंद", "कैंसिल"],
    summaryTitle: "Here's your enquiry:",
    labels: { name: "Name", phone: "Phone", need: "Requirement", city: "City", message: "Note" },
    waBtn: "Send on WhatsApp",
    waHelp: "Tap the button, then press Send in WhatsApp so our team receives it.",
    mailOk: "A copy has also been emailed to our team.",
    callTeam: "Talk to the team on WhatsApp",
    hours: "Mon–Sat, 10:00–19:00 IST",
    micDenied: "Microphone permission was denied. You can type instead.",
    noSpeech: "I didn't catch that. Please try again.",
    waMsgHead: "New enquiry from website chat:",
  },
  hi: {
    title: "EduErpee असिस्टेंट",
    sub: "हमारे सॉफ्टवेयर और सेवाओं के बारे में पूछें",
    placeholder: "अपना सवाल लिखें…",
    send: "भेजें",
    close: "चैट बंद करें",
    mic: "बोलें",
    micStop: "सुनना बंद करें",
    speakOn: "जवाब बोलकर सुनाएं: चालू",
    speakOff: "जवाब बोलकर सुनाएं: बंद",
    listening: "सुन रहा हूँ…",
    open: "हमसे चैट करें",
    consent:
      "आपकी पूछताछ टीम तक पहुँचाने के लिए मैं आपका नाम, फोन और ज़रूरत पूछूँगा। यह जानकारी सिर्फ़ आपसे संपर्क करने के लिए उपयोग होगी (प्राइवेसी पॉलिसी देखें)। कभी भी \"रद्द\" लिखकर रोक सकते हैं।",
    askName: "आपका नाम क्या है?",
    askPhone: "धन्यवाद! आपका फोन नंबर (WhatsApp हो तो बेहतर)?",
    badPhone: "यह सही फोन नंबर नहीं लग रहा। कृपया 10 अंकों का नंबर लिखें (+91 जोड़ सकते हैं)।",
    askNeed: "आपको क्या चाहिए? (जैसे: स्कूल ERP, वेबसाइट, मोबाइल ऐप, हॉस्पिटल सॉफ्टवेयर…)",
    askCity: "आप किस शहर/जगह से हैं?",
    askMsg: "कुछ और बताना चाहें? (आगे बढ़ने के लिए \"स्किप\" लिखें)",
    cancelled: "ठीक है, रद्द कर दिया। और कुछ पूछना हो तो पूछिए।",
    skip: ["skip", "no", "nahi", "nahin", "none", "नहीं", "स्किप"],
    cancel: ["cancel", "stop", "exit", "band", "रद्द", "बंद", "कैंसिल"],
    summaryTitle: "यह आपकी पूछताछ है:",
    labels: { name: "नाम", phone: "फोन", need: "ज़रूरत", city: "शहर", message: "नोट" },
    waBtn: "WhatsApp पर भेजें",
    waHelp: "बटन दबाएं, फिर WhatsApp में Send दबाएं ताकि हमारी टीम को मिल जाए।",
    mailOk: "इसकी एक कॉपी हमारी टीम को ईमेल भी कर दी गई है।",
    callTeam: "WhatsApp पर टीम से बात करें",
    hours: "सोम–शनि, 10:00–19:00 IST",
    micDenied: "माइक्रोफ़ोन की अनुमति नहीं मिली। आप टाइप कर सकते हैं।",
    noSpeech: "मैं सुन नहीं पाया। कृपया फिर कोशिश करें।",
    waMsgHead: "वेबसाइट चैट से नई पूछताछ:",
  },
} as const;

// Minimal typings for the Web Speech API (not in lib.dom for all TS versions).
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SRCtor = new () => SpeechRecognitionLike;

function getSR(): SRCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: SRCtor; webkitSpeechRecognition?: SRCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { lang: siteLang } = useI18n();
  const content = useLocalizedContent();
  const [lang, setLang] = useState<Lang>(siteLang === "hi" ? "hi" : "en");
  const l = L[lang];
  const bt = ui(lang);

  const knowledge = useMemo<Knowledge>(
    () => ({
      lang,
      solutions: content.solutions,
      services: content.services,
      industries: content.industries,
      details: lang === "hi" ? { ...solutionDetailsEn, ...solutionDetailsHi } : solutionDetailsEn,
      contact: {
        phone: contactInfo.phone,
        email: contactInfo.email,
        hours: l.hours,
        azamgarh: contactInfo.offices[0].address,
        noida: contactInfo.offices[1].address,
        mau: contactInfo.offices[2].address,
      },
      base: `/${siteLang}`,
    }),
    [content, lang, siteLang, l.hours]
  );

  const [msgs, setMsgs] = useState<Msg[]>(() => [
    { from: "bot", text: ui(siteLang === "hi" ? "hi" : "en").greeting, chips: [...ui(siteLang === "hi" ? "hi" : "en").chipsMain] },
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState<Step>("chat");
  const [lead, setLead] = useState<Lead>({ name: "", phone: "", need: "", city: "", message: "" });
  const [honey, setHoney] = useState("");
  const [listening, setListening] = useState(false);
  const [speak, setSpeak] = useState(false);
  const [micError, setMicError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const SR = useMemo(getSR, []);
  const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, step]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      recRef.current?.stop();
      if (canSpeak) window.speechSynthesis.cancel();
    };
  }, [onClose, canSpeak]);

  const say = useCallback(
    (m: Omit<Msg, "from">) => {
      setMsgs((p) => [...p, { from: "bot", ...m }]);
      if (speak && canSpeak) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(m.text.replace(/[•\n]+/g, ". "));
        u.lang = lang === "hi" ? "hi-IN" : "en-IN";
        window.speechSynthesis.speak(u);
      }
    },
    [speak, canSpeak, lang]
  );

  const buildWaText = (ld: Lead) =>
    [
      l.waMsgHead,
      `${l.labels.name}: ${ld.name}`,
      `${l.labels.phone}: ${ld.phone}`,
      `${l.labels.need}: ${ld.need}`,
      `${l.labels.city}: ${ld.city}`,
      ld.message && `${l.labels.message}: ${ld.message}`,
      `Page: ${window.location.href}`,
    ]
      .filter(Boolean)
      .join("\n");

  const waLink = (text?: string) => `https://wa.me/${WA_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

  const finish = async (ld: Lead) => {
    setLead(ld);
    setStep("done");
    trackEvent("chatbot_lead", { need: ld.need.slice(0, 80) });
    let sent = false;
    if (WEB3FORMS_KEY && !honey) {
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Website chat enquiry — ${ld.need.slice(0, 60)}`,
            from_name: "EduErpee website chatbot",
            name: ld.name,
            phone: ld.phone,
            requirement: ld.need,
            city: ld.city,
            note: ld.message,
            page: window.location.href,
            botcheck: "",
          }),
        });
        sent = r.ok;
      } catch {
        sent = false;
      }
    }
    const summary = [
      l.summaryTitle,
      `${l.labels.name}: ${ld.name}`,
      `${l.labels.phone}: ${ld.phone}`,
      `${l.labels.need}: ${ld.need}`,
      `${l.labels.city}: ${ld.city}`,
      ld.message ? `${l.labels.message}: ${ld.message}` : null,
      "",
      l.waHelp,
      sent ? l.mailOk : null,
    ]
      .filter((x): x is string => typeof x === "string")
      .join("\n")
      .trim();
    say({ text: summary, wa: true });
  };

  const handleLeadStep = (raw: string) => {
    const v = raw.trim();
    const low = v.toLowerCase();
    if (l.cancel.some((c) => low === c)) {
      setStep("chat");
      say({ text: l.cancelled, chips: [...bt.chipsMain] });
      return;
    }
    if (step === "name") {
      if (v.length < 2) return say({ text: l.askName });
      setLead((p) => ({ ...p, name: v.slice(0, 80) }));
      setStep("phone");
      return say({ text: l.askPhone });
    }
    if (step === "phone") {
      const digits = v.replace(/\D/g, "");
      const ok = digits.length === 10 || (digits.length >= 11 && digits.length <= 13);
      if (!ok) return say({ text: l.badPhone });
      setLead((p) => ({ ...p, phone: v.slice(0, 20) }));
      setStep("need");
      return say({ text: l.askNeed, chips: knowledge.solutions.slice(0, 4).map((s) => s.title) });
    }
    if (step === "need") {
      setLead((p) => ({ ...p, need: v.slice(0, 200) }));
      setStep("city");
      return say({ text: l.askCity });
    }
    if (step === "city") {
      setLead((p) => ({ ...p, city: v.slice(0, 80) }));
      setStep("message");
      return say({ text: l.askMsg, chips: [l.skip[0]] });
    }
    if (step === "message") {
      const note = (l.skip as readonly string[]).includes(low) ? "" : v.slice(0, 400);
      const ld = { ...lead, message: note };
      void finish(ld);
    }
  };

  const startLead = () => {
    setLead({ name: "", phone: "", need: "", city: "", message: "" });
    setStep("name");
    say({ text: `${l.consent}\n\n${l.askName}` });
  };

  const handleSend = (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    if (hasDevanagari(text) && lang !== "hi") setLang("hi");
    setMsgs((p) => [...p, { from: "user", text: text.slice(0, 500) }]);
    if (step !== "chat" && step !== "done") {
      handleLeadStep(text);
      return;
    }
    if (step === "done") setStep("chat");
    const k = hasDevanagari(text) && lang !== "hi" ? { ...knowledge, lang: "hi" as Lang } : knowledge;
    // quick-reply labels that mean "start enquiry"
    const wantsLeadChip = [bt.chipsMain[3], bt.getDemo, "Get a quote & demo", "डेमो/कोटेशन चाहिए", "Talk to the team", "टीम से बात करें", "Request a call back", "कॉल बैक चाहिए", "Book a free demo", "फ्री डेमो बुक करें"].includes(text);
    const r = wantsLeadChip ? { text: ui(k.lang).leadIntro, action: "lead" as const } : answer(text, k);
    trackEvent("chatbot_message", { intent: r.action ?? "answer" });
    window.setTimeout(() => {
      say({ text: r.text, links: r.links, chips: r.chips });
      if (r.action === "lead") window.setTimeout(startLead, 250);
      else if (r.action === "whatsapp") say({ text: "", wa: true });
    }, 250);
  };

  const toggleMic = () => {
    setMicError("");
    if (!SR) return;
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const rec = new SR();
    rec.lang = lang === "hi" ? "hi-IN" : "en-IN";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      const t = e.results[0]?.[0]?.transcript?.trim();
      if (t) handleSend(t);
      else setMicError(l.noSpeech);
    };
    rec.onerror = (e) => {
      setMicError(e.error === "not-allowed" || e.error === "service-not-allowed" ? l.micDenied : l.noSpeech);
      setListening(false);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const waForLast = step === "done" ? waLink(buildWaText(lead)) : waLink();

  return (
    <div
      role="dialog"
      aria-label={l.title}
      className="fixed inset-x-2 bottom-2 z-[60] flex h-[min(640px,calc(100dvh-1rem))] flex-col overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-2xl shadow-navy-950/25 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[390px]"
    >
      <div className="flex items-center gap-3 bg-navy-900 px-4 py-3 text-white">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-orange">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold leading-tight">{l.title}</p>
          <p className="truncate text-xs text-white/70">{l.sub}</p>
        </div>
        {canSpeak && (
          <button
            type="button"
            onClick={() => {
              if (speak) window.speechSynthesis.cancel();
              setSpeak(!speak);
            }}
            aria-pressed={speak}
            aria-label={speak ? l.speakOn : l.speakOff}
            title={speak ? l.speakOn : l.speakOff}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10"
          >
            {speak ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>
        )}
        <button type="button" onClick={onClose} aria-label={l.close} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto bg-mist-50 px-3 py-4" aria-live="polite">
        {msgs.map((m, i) => {
          if (m.from === "bot" && !m.text && m.wa) {
            return (
              <div key={i} className="flex">
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white">
                  {l.callTeam}
                </a>
              </div>
            );
          }
          return (
            <div key={i} className={`flex ${m.from === "user" ? "justify-end" : ""}`}>
              <div className={`max-w-[88%] whitespace-pre-line break-words rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${m.from === "user" ? "rounded-br-sm bg-brand-orange text-white" : "rounded-bl-sm bg-white text-navy-950 shadow-sm ring-1 ring-navy-900/5"}`}>
                {m.text}
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((lk) => (
                      <Link key={lk.href} to={lk.href} onClick={onClose} className="inline-flex min-h-9 items-center rounded-full border border-brand-orange/40 px-3 text-[13px] font-semibold text-brand-orange hover:bg-brand-orange/5">
                        {lk.label}
                      </Link>
                    ))}
                  </div>
                )}
                {m.wa && (
                  <a href={waForLast} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white">
                    {step === "done" ? l.waBtn : l.callTeam}
                  </a>
                )}
                {m.chips && i === msgs.length - 1 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {m.chips.map((c) => (
                      <button key={c} type="button" onClick={() => handleSend(c)} className="min-h-9 rounded-full border border-navy-900/15 bg-white px-3 text-[13px] font-medium text-navy-900 hover:border-brand-orange hover:text-brand-orange">
                        {c}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {(listening || micError) && (
        <p className="bg-white px-4 pt-2 text-xs text-navy-700" role="status">
          {listening ? l.listening : micError}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2 border-t border-navy-900/10 bg-white p-2.5"
      >
        {/* honeypot — real visitors never see or fill this */}
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={honey} onChange={(e) => setHoney(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" />
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder={l.placeholder}
          aria-label={l.placeholder}
          inputMode={step === "phone" ? "tel" : "text"}
          className="min-h-11 min-w-0 flex-1 rounded-full border border-navy-900/15 bg-mist-50 px-4 text-[15px] text-navy-950 outline-none focus:border-brand-orange"
        />
        {SR && (
          <button type="button" onClick={toggleMic} aria-label={listening ? l.micStop : l.mic} aria-pressed={listening} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${listening ? "bg-red-500 text-white" : "bg-mist-100 text-navy-900 hover:bg-mist-200"}`}>
            {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
        )}
        <button type="submit" aria-label={l.send} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white hover:opacity-90">
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
