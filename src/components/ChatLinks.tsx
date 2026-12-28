import { SITE_CONFIG } from "@/data/site-config";
import { outlineButton } from "./ui";

const { chat, phoneHref } = SITE_CONFIG;

const LINKS = [
  { label: "Call", href: phoneHref },
  { label: "Text", href: phoneHref.replace("tel:", "sms:") },
  { label: "Messenger", href: chat.messenger && `https://m.me/${chat.messenger}` },
  { label: "WhatsApp", href: chat.whatsapp && `https://wa.me/${chat.whatsapp}` },
  { label: "Viber", href: chat.viber && `viber://chat?number=%2B${chat.viber}` },
].filter((link) => link.href);

/** One tap to call, text or chat. The chat apps appear once they are filled in under `chat` in site-config.ts. */
export function ChatLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {LINKS.map((link) => (
        <a key={link.label} href={link.href} className={`${outlineButton} px-5 py-3`}>
          {link.label}
        </a>
      ))}
    </div>
  );
}
