import { useEffect, useState, type FormEvent } from 'react';
import { Send, X } from 'lucide-react';
import {
  CHAT_QUICK_REPLIES,
  HEAD_OFFICE,
  VERIFIED_PURCHASES,
} from '../data/footerData';

interface ChatMessage {
  id: string;
  sender: 'support' | 'user';
  text: string;
}

export function FloatingWidgets() {
  const [purchaseIndex, setPurchaseIndex] = useState(0);
  const [showToast, setShowToast] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'support',
      text: 'আসসালামু আলাইকুম! Panjabi Point-এ স্বাগতম। পাঞ্জাবি বা অর্ডার সম্পর্কে কীভাবে সাহায্য করতে পারি?',
    },
  ]);

  useEffect(() => {
    if (!showToast) return;
    const timer = window.setInterval(() => {
      setPurchaseIndex((prev) => (prev + 1) % VERIFIED_PURCHASES.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [showToast]);

  const currentPurchase = VERIFIED_PURCHASES[purchaseIndex];

  const handleQuickReply = (question: string, answer: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: question },
      { id: `s-${Date.now() + 1}`, sender: 'support', text: answer },
    ]);
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `s-${Date.now() + 1}`,
        sender: 'support',
        text: `ধন্যবাদ! আপনার মেসেজটি পেয়েছি। দ্রুত উত্তরের জন্য আমাদের WhatsApp (${HEAD_OFFICE.whatsapp}) অথবা হটলাইন (${HEAD_OFFICE.phone})-এ যোগাযোগ করতে পারেন।`,
      },
    ]);
    setChatInput('');
  };

  return (
    <>
      {/* Bottom-Left Verified Purchase Toast */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-40 group bg-white rounded-xl shadow-[0_8px_28px_rgba(15,23,42,0.22)] border border-slate-100 px-3.5 py-3 flex items-center gap-3.5 w-[278px] sm:w-[295px]"
        >
          {/* Green Shopping Bag Icon Box */}
          <div className="w-11 h-11 rounded-lg bg-[#e9f9ef] flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-[#22c55e]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18 6h-2a4 4 0 0 0-8 0H6a2 2 0 0 0-2 2v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a2 2 0 0 0-2-2Zm-6-2a2 2 0 0 1 2 2h-4a2 2 0 0 1 2-2Z" />
            </svg>
          </div>

          {/* Purchase Details */}
          <div className="min-w-0 flex-1 pr-3">
            <p className="font-bengali text-[13.5px] leading-[1.35] text-slate-700">
              <span className="font-bold text-slate-900">
                {currentPurchase.name},
              </span>{' '}
              {currentPurchase.city} থেকে এইমাত্র অর্ডার করেছেন
            </p>
            <div className="mt-1.5 flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.04em] text-[#16a34a] uppercase">
              <svg
                viewBox="0 0 20 20"
                className="w-3.5 h-3.5 shrink-0"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>VERIFIED PURCHASE</span>
            </div>
          </div>

          {/* Dismiss Button */}
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label="Close purchase notification"
            className="absolute top-2 right-2 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Bottom-Right Floating Chat Panel */}
      {isChatOpen && (
        <div
          role="dialog"
          aria-label="Panjabi Point Live Chat"
          className="fixed bottom-[76px] right-4 z-50 w-[320px] sm:w-[350px] bg-white rounded-2xl shadow-[0_18px_45px_rgba(15,23,42,0.28)] border border-slate-200 overflow-hidden flex flex-col"
        >
          {/* Chat Header */}
          <div className="bg-[#0018ff] text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <h3 className="text-[15px] font-bold leading-tight">
                Panjabi Point Support
              </h3>
              <p className="font-bengali text-[12px] text-blue-100 mt-0.5">
                সাধারণত কয়েক মিনিটের মধ্যে উত্তর দেওয়া হয়
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsChatOpen(false)}
              aria-label="Close chat"
              className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 max-h-[260px] overflow-y-auto bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`font-bengali text-[13.5px] leading-relaxed px-3.5 py-2.5 rounded-2xl max-w-[85%] ${
                    msg.sender === 'user'
                      ? 'bg-[#0018ff] text-white rounded-br-sm'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          <div className="px-3.5 py-2.5 bg-white border-t border-slate-100 flex flex-wrap gap-1.5">
            {CHAT_QUICK_REPLIES.map((item) => (
              <button
                key={item.question}
                type="button"
                onClick={() => handleQuickReply(item.question, item.answer)}
                className="font-bengali text-[12px] font-medium px-2.5 py-1 rounded-md bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#0018ff] transition-colors cursor-pointer"
              >
                {item.question}
              </button>
            ))}
          </div>

          {/* Message Form */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="আপনার মেসেজ লিখুন..."
              className="font-bengali flex-1 text-[13.5px] px-3 py-2 rounded-lg bg-slate-100 text-slate-900 placeholder:text-slate-500 focus:outline-2 focus:outline-[#0018ff]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-lg bg-[#0018ff] hover:bg-[#0014d9] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Bottom-Right Floating Action Stack */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${HEAD_OFFICE.whatsappDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title={`WhatsApp: ${HEAD_OFFICE.whatsapp}`}
          className="w-11 h-11 rounded-full bg-[#4ade6b] hover:bg-[#38cf5b] text-white shadow-[0_6px_18px_rgba(37,211,102,0.38)] flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-6 h-6"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16.01 4.8c-6.17 0-11.2 5.02-11.2 11.2 0 1.98.52 3.91 1.5 5.61L4.7 27.3l5.84-1.53a11.15 11.15 0 0 0 5.47 1.43h.01c6.17 0 11.2-5.02 11.2-11.2 0-2.99-1.16-5.8-3.28-7.92a11.13 11.13 0 0 0-7.93-3.28Zm0 20.52h-.01a9.28 9.28 0 0 1-4.74-1.3l-.34-.2-3.47.91.93-3.38-.22-.35a9.27 9.27 0 0 1-1.43-4.99c0-5.13 4.18-9.31 9.31-9.31 2.49 0 4.82.97 6.58 2.73a9.25 9.25 0 0 1 2.73 6.58c0 5.14-4.18 9.31-9.34 9.31Zm5.11-6.97c-.28-.14-1.66-.82-1.91-.91-.26-.09-.44-.14-.63.14-.19.28-.72.91-.89 1.1-.16.19-.33.21-.61.07-.28-.14-1.18-.44-2.25-1.39-.83-.74-1.4-1.66-1.56-1.94-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.19-.28.28-.47.09-.19.05-.35-.02-.49-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.47-.63-.48h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34 0 1.38 1 2.72 1.14 2.9.14.19 1.97 3.01 4.78 4.22.67.29 1.19.46 1.59.59.67.21 1.28.18 1.76.11.54-.08 1.66-.68 1.89-1.33.23-.66.23-1.22.16-1.33-.07-.12-.26-.19-.54-.33Z" />
          </svg>
        </a>

        {/* Phone Call Button */}
        <a
          href={`tel:${HEAD_OFFICE.phone}`}
          aria-label={`Call ${HEAD_OFFICE.phone}`}
          title={`Call: ${HEAD_OFFICE.phone}`}
          className="w-11 h-11 rounded-full bg-[#00e676] hover:bg-[#00cf6a] text-white shadow-[0_6px_18px_rgba(0,230,118,0.38)] flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
          </svg>
        </a>

        {/* Blue Chat Pill Button */}
        <button
          type="button"
          onClick={() => setIsChatOpen((open) => !open)}
          aria-expanded={isChatOpen}
          className="h-11 px-5 rounded-full bg-[#0018ff] hover:bg-[#0014d9] text-white shadow-[0_8px_24px_rgba(0,24,255,0.4)] flex items-center gap-2 font-bengali font-semibold text-[15px] transition-transform duration-150 hover:scale-[1.03] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 shrink-0"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 3C6.48 3 2 6.84 2 11.58c0 2.7 1.46 5.1 3.74 6.67V22l3.43-1.88c.91.25 1.86.38 2.83.38 5.52 0 10-3.84 10-8.58C22 6.84 17.52 3 12 3Zm-3.5 9.8a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm3.5 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Zm3.5 0a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z" />
          </svg>
          <span>চ্যাট করুন</span>
        </button>
      </div>
    </>
  );
}
