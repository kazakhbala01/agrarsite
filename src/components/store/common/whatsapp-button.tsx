import { MessageCircle } from "lucide-react";

export function WhatsappButton() {
  return (
    <a
      href="https://wa.me/77001234567"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 rounded-full bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-2xl shadow-primary-600/35 transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp
    </a>
  );
}
