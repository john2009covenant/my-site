import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import {
  User,
  Briefcase,
  Layers,
  Film,
  Share2,
  ArrowUpRight,
  Send,
  Sparkles,
  Mail,
  Globe,
  Check,
  Copy,
  AtSign,
  Code2,
} from "lucide-react";

type Tab = "about" | "portfolio" | "works" | "media" | "contact";

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@johnpj",
    href: "https://github.com/johnpj",
    icon: Code2,
  },
  {
    label: "Global Penfriends",
    handle: "Penpal Profile",
    href: "https://www.globalpenfriends.com",
    icon: Globe,
  },
  {
    label: "X / Social",
    handle: "@johnpj",
    href: "https://x.com",
    icon: AtSign,
  },
];

const CONTACT_EMAIL = "john@example.com";

const PORTFOLIO_ITEMS = [
  {
    title: "KONNEKT",
    tag: "Featured • React Native • Expo • Convex",
    status: "In Development",
    summary:
      "Real-time mobile messaging app built from Termux with direct, group, and channel conversations, voice notes, view-once media, reactions, and search.",
  },
  {
    title: "Pocket Studio",
    tag: "Featured • React • TypeScript • Motion • Convex",
    status: "Local Dev",
    summary:
      "Custom mobile-first personal hub with animated transitions, modular sections, and a live Convex-backed notes wall.",
  },
];

const MY_WORKS = [
  {
    title: "Mobile & Web Engineering",
    tag: "TypeScript • React • Vite • Tailwind",
    status: "Ongoing",
    summary:
      "Responsive interfaces, full-stack data flows, and mobile terminal workflows built step by step.",
  },
  {
    title: "Writing & Reflections",
    tag: "Notes • Poetry • Essays",
    status: "Drafts",
    summary:
      "Personal reflections on craft, discipline, everyday observations, and creative ideas.",
  },
];

const MEDIA_ITEMS = [
  {
    title: "Amapiano Instrumental Sketches",
    tag: "Audio • Suno AI",
    status: "Experiments",
    summary:
      "Rhythmic grooves, log drum patterns, and chord progressions explored through prompt iteration.",
  },
  {
    title: "Visual & UI Motion Studies",
    tag: "Motion • Layout Transitions",
    status: "Active",
    summary:
      "Spring indicators, panel transitions, and dark-surface card spacing tuned for mobile screens.",
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("about");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const notes = useQuery(api.guestbook.list);
  const signGuestbook = useMutation(api.guestbook.sign);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || sending) return;
    setSending(true);
    try {
      await signGuestbook({ name, message });
      setMessage("");
    } finally {
      setSending(false);
    }
  };

  const studioRooms: {
    id: Tab;
    label: string;
    subtitle: string;
    icon: typeof User;
  }[] = [
    { id: "about", label: "About Me", subtitle: "Identity & focus", icon: User },
    { id: "portfolio", label: "Portfolio", subtitle: "Signature builds", icon: Briefcase },
    { id: "works", label: "My Works", subtitle: "Projects & drafts", icon: Layers },
    { id: "media", label: "Media", subtitle: "Sound & visuals", icon: Film },
  ];

  const renderTabButton = (
    id: Tab,
    label: string,
    Icon: typeof User,
    subtitle?: string,
    fullWidth = false
  ) => {
    const isActive = activeTab === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => setActiveTab(id)}
        className={`relative flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
          fullWidth ? "w-full justify-between" : "justify-start"
        } ${
          isActive
            ? "border-amber-300 text-stone-950"
            : "border-stone-800/90 bg-stone-950/75 text-stone-300 hover:border-stone-700 hover:text-white"
        }`}
      >
        {isActive && (
          <motion.span
            layoutId="console-active-tile"
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute inset-0 rounded-2xl bg-amber-400"
          />
        )}
        <span className="relative z-10 flex items-center gap-3 min-w-0">
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
              isActive
                ? "bg-stone-950/15 text-stone-950"
                : "bg-stone-900 text-amber-300"
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold">{label}</span>
            {subtitle && (
              <span
                className={`block truncate text-[11px] ${
                  isActive ? "text-stone-900/80" : "text-stone-400"
                }`}
              >
                {subtitle}
              </span>
            )}
          </span>
        </span>
        {fullWidth && (
          <span
            className={`relative z-10 text-xs font-medium ${
              isActive ? "text-stone-950" : "text-amber-300"
            }`}
          >
            Open
          </span>
        )}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-400 selection:text-stone-950">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-stone-800/80 bg-stone-900/60 p-6 sm:p-8 backdrop-blur"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Pocket Studio
            </span>
            <span className="text-xs text-stone-400">Ojo, Lagos • Built on Termux</span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            John
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base">
            A modular space split into four studio decks and a dedicated channel for socials, email, and live notes.
          </p>

          <nav aria-label="Pocket Studio Sections" className="mt-6 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              {studioRooms.map((room) =>
                renderTabButton(room.id, room.label, room.icon, room.subtitle, false)
              )}
            </div>
            {renderTabButton(
              "contact",
              "Contact / Social Media Info",
              Share2,
              "Links, copyable email & live Notes Wall",
              true
            )}
          </nav>
        </motion.header>

        <main className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === "about" && (
              <motion.section
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6 space-y-3"
              >
                <span className="text-xs font-medium text-amber-300">About Me</span>
                <h2 className="text-xl font-semibold text-white">Building from scratch, step by step</h2>
                <p className="text-sm leading-relaxed text-stone-300">
                  I build full-stack apps and web projects directly from a mobile Termux setup while balancing software work with reading, writing, and music exploration.
                </p>
              </motion.section>
            )}

            {activeTab === "portfolio" && (
              <motion.section
                key="portfolio"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid gap-4"
              >
                {PORTFOLIO_ITEMS.map((item) => (
                  <article key={item.title} className="group rounded-2xl border border-stone-800 bg-stone-900/50 p-6 transition hover:border-stone-700">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-medium text-amber-300">{item.tag}</span>
                        <h2 className="mt-1 flex items-center gap-1.5 text-xl font-semibold text-white">
                          {item.title}
                          <ArrowUpRight className="h-4 w-4 text-stone-500 transition group-hover:text-amber-300" />
                        </h2>
                      </div>
                      <span className="rounded-full border border-stone-700 bg-stone-800/80 px-3 py-1 text-xs text-stone-300">{item.status}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-stone-300">{item.summary}</p>
                  </article>
                ))}
              </motion.section>
            )}

            {activeTab === "works" && (
              <motion.section
                key="works"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid gap-4"
              >
                {MY_WORKS.map((item) => (
                  <article key={item.title} className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-medium text-amber-300">{item.tag}</span>
                        <h2 className="mt-1 text-lg font-semibold text-white">{item.title}</h2>
                      </div>
                      <span className="rounded-full border border-stone-700 bg-stone-800/80 px-3 py-1 text-xs text-stone-300">{item.status}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-stone-300">{item.summary}</p>
                  </article>
                ))}
              </motion.section>
            )}

            {activeTab === "media" && (
              <motion.section
                key="media"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid gap-4"
              >
                {MEDIA_ITEMS.map((item) => (
                  <article key={item.title} className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-medium text-amber-300">{item.tag}</span>
                        <h2 className="mt-1 text-lg font-semibold text-white">{item.title}</h2>
                      </div>
                      <span className="rounded-full border border-stone-700 bg-stone-800/80 px-3 py-1 text-xs text-stone-300">{item.status}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-stone-300">{item.summary}</p>
                  </article>
                ))}
              </motion.section>
            )}

            {activeTab === "contact" && (
              <motion.section
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
                  <span className="text-xs font-medium text-amber-300">Contact &amp; Social Media Info</span>
                  <h2 className="mt-1 text-lg font-semibold text-white">Where to find me</h2>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {SOCIAL_LINKS.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 rounded-full border border-stone-800 bg-stone-950/80 px-3.5 py-1.5 text-xs font-medium text-stone-300 transition hover:border-amber-400/50 hover:text-white"
                        >
                          <Icon className="h-3.5 w-3.5 text-amber-300" />
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-stone-500 transition group-hover:text-amber-300" />
                        </a>
                      );
                    })}
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-full border border-stone-800 bg-stone-950/80 px-3.5 py-1.5 text-xs font-medium text-stone-300 transition hover:border-amber-400/50 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Mail className="h-3.5 w-3.5 text-amber-300" />
                          <span>Copy Email</span>
                          <Copy className="h-3 w-3 text-stone-500" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <form onSubmit={handleSign} className="rounded-2xl border border-stone-800 bg-stone-900/60 p-5">
                  <h2 className="text-base font-semibold text-white">Notes Wall</h2>
                  <p className="mt-1 text-xs text-stone-400">Synced in real time via Convex.</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={40}
                      className="rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Write a short note..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      maxLength={280}
                      className="rounded-xl border border-stone-800 bg-stone-950 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-400 focus:outline-none sm:col-span-2"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending || !name.trim() || !message.trim()}
                    className="mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-amber-300 disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                    {sending ? "Posting..." : "Post Note"}
                  </button>
                </form>

                <div className="space-y-3">
                  {notes === undefined ? (
                    <p className="py-6 text-center text-sm text-stone-400">Loading live notes...</p>
                  ) : notes.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-stone-800 py-8 text-center text-sm text-stone-400">No notes yet—be the first to sign the wall.</p>
                  ) : (
                    notes.map((note) => (
                      <div key={note._id} className="rounded-2xl border border-stone-800 bg-stone-900/40 p-4">
                        <div className="text-xs font-semibold text-amber-300">{note.name}</div>
                        <p className="mt-1 text-sm text-stone-200">{note.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
