import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const QUICK_PROMPTS = [
  'Show Hand Wash & Personal Care',
  'Bulk 5L–50L Institutional Cleaners',
  'H2O Chlore Pool & Water Care',
  'Bhopal Address & Contact',
];

export default function ChatWidget() {
  const { categories, settings } = useStore();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Welcome to Surya Labs AI. Ask about our 85+ formulations, 7 brands, bulk 5L–50L supply, or Bhopal contact details.',
    },
  ]);

  const waNumber = settings.phone2.replace(/[^0-9]/g, '');
  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.items.length, 0),
    [categories]
  );

  const buildReply = (text) => {
    const q = text.toLowerCase();

    if (q.includes('address') || q.includes('contact') || q.includes('phone') || q.includes('bhopal') || q.includes('email')) {
      return {
        text: `Surya Labs HQ: ${settings.address}. Call ${settings.phone1} / ${settings.phone2} or email ${settings.email}.`,
        waText: 'Hello Surya Labs, I would like to connect with your Bhopal team.',
        link: { to: '/contact', label: 'Open Contact Page →' },
      };
    }

    if (q.includes('bulk') || q.includes('institutional') || q.includes('private') || q.includes('distributor') || q.includes('5l')) {
      return {
        text: 'We supply 5L–50L institutional concentrates (S1–S9 under Surya Hygiene Professional) and turnkey private-label manufacturing from Govindpura, Bhopal.',
        waText: 'Hello Surya Labs, I am interested in bulk 5L-50L institutional / private-label supply.',
        link: { to: '/solutions?brand=Surya%20Hygiene%20Professional#catalogue', label: 'View Institutional S1–S9 →' },
      };
    }

    const matches = [];
    for (const cat of categories) {
      for (const item of cat.items) {
        if (
          item.name.toLowerCase().includes(q) ||
          item.brand.toLowerCase().includes(q) ||
          cat.title.toLowerCase().includes(q) ||
          q.split(/\s+/).some((w) => w.length > 2 && (item.name.toLowerCase().includes(w) || cat.title.toLowerCase().includes(w) || item.brand.toLowerCase().includes(w)))
        ) {
          matches.push(`${item.sno} ${item.name} (${item.brand})`);
          if (matches.length >= 5) break;
        }
      }
      if (matches.length >= 5) break;
    }

    if (matches.length > 0) {
      return {
        text: `Matching formulations (${totalProducts} total in catalog): ${matches.join(' • ')}.`,
        waText: `Hello Surya Labs, I would like pricing and details for: ${text}`,
        link: { to: '/solutions#catalogue', label: 'Browse Full Catalogue →' },
      };
    }

    return {
      text: `We manufacture ${totalProducts}+ formulations across 14 categories and 7 brands (Surya Hygiene, Surya Luxury, H2O Chlore, Surya Hygiene Professional, Surya Public Health, Surya Essentials & Surya Labs).`,
      waText: `Hello Surya Labs, I have an inquiry regarding: ${text}`,
      link: { to: '/solutions#catalogue', label: 'Explore 85+ Products →' },
    };
  };

  const sendMessage = (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const reply = buildReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', ...reply },
    ]);
    setInput('');
  };

  return (
    <div className="chat-widget-root">
      {open && (
        <div className="ai-chat-panel" role="dialog" aria-label="Surya Labs AI Assistant">
          <div className="ai-chat-head">
            <div>
              <strong>Surya Labs AI</strong>
              <span>85+ Formulations &amp; B2B Support</span>
            </div>
            <button
              type="button"
              className="ai-chat-close"
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
            >
              ✕
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((m, idx) => (
              <div key={idx} className={`ai-msg ${m.role}`}>
                <p>{m.text}</p>
                {m.link && (
                  <div className="ai-msg-actions">
                    <Link to={m.link.to} onClick={() => setOpen(false)}>
                      {m.link.label}
                    </Link>
                    {m.waText && (
                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(m.waText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp →
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="ai-chat-prompts">
            {QUICK_PROMPTS.map((p) => (
              <button key={p} type="button" onClick={() => sendMessage(p)}>
                {p}
              </button>
            ))}
          </div>

          <form
            className="ai-chat-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a product or bulk order..."
            />
            <button type="submit" aria-label="Send message">
              →
            </button>
          </form>
        </div>
      )}

      <div className="chat-fab-stack">
        <a
          href={`https://wa.me/${waNumber}?text=${encodeURIComponent('Hello Surya Labs, I would like to inquire about your products.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fab-whatsapp"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Surya Labs"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.26.62.88 2.15.96 2.31.08.16.13.35.02.56-.1.21-.15.34-.3.52-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.21.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.16 1.38z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          className={`fab-ai-chat${open ? ' active' : ''}`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Surya AI Chat"
        >
          <span className="fab-ai-dot" />
          <span>{open ? 'Close AI' : 'Surya AI'}</span>
        </button>
      </div>
    </div>
  );
}
