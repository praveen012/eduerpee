import { Suspense, lazy, useState } from "react";
import { MessageCircle } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

// The chat panel (and its knowledge base) is loaded only when a visitor
// opens it, so the bot adds nothing to first paint or the static HTML.
const ChatPanel = lazy(() => import("./ChatPanel"));

export function ChatWidget() {
  const { lang } = useI18n();
  const [open, setOpen] = useState(false);
  const label = lang === "hi" ? "हमसे चैट करें" : "Chat with us";

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          onMouseEnter={() => void import("./ChatPanel")}
          onFocus={() => void import("./ChatPanel")}
          aria-label={label}
          className="fixed bottom-5 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-brand-orange pl-4 pr-5 text-[15px] font-semibold text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 sm:right-6"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="hidden sm:inline">{label}</span>
        </button>
      )}
      {open && (
        <Suspense fallback={null}>
          <ChatPanel onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
