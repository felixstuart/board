"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useCallback } from "react";

// ─── Mock data ───────────────────────────────────────────────────────────────

const MOCK_FEED = [
  { user: "Ms. Rivera", handle: "mrivera", avatar: "R", color: "#ec4899", text: "Great work on today's presentations! Grades posted by Friday.", likes: 31, tag: "teacher" },
  { user: "Alex M.", handle: "alexm", avatar: "A", color: "#6366f1", text: "Just finished our robotics competition — 2nd place! So proud of the team 🤖", likes: 24, tag: null },
  { user: "Coach Davis", handle: "cdavis", avatar: "C", color: "#f97316", text: "Practice moved to 4:30 tomorrow. See you on the field!", likes: 42, tag: "teacher" },
  { user: "Jordan K.", handle: "jordank", avatar: "J", color: "#8b5cf6", text: "AP History study group in room 204 tomorrow at 3pm. #studying", likes: 8, tag: null },
  { user: "Priya N.", handle: "priya", avatar: "P", color: "#a855f7", text: "Spring musical tickets on sale! Get yours before they sell out 🎭", likes: 56, tag: null },
  { user: "Dr. Patel", handle: "drpatel", avatar: "D", color: "#10b981", text: "College application workshop this Thursday in the auditorium.", likes: 19, tag: "teacher" },
];

const FEATURES = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.275 2.903 2.846 2.903h9.407c1.572 0 2.847-1.303 2.847-2.903V8.25c0-1.6-1.275-2.903-2.847-2.903H5.596C4.024 5.347 2.75 6.65 2.75 8.25v6.51Z" />
      </svg>
    ),
    title: "Rich Social Feed",
    desc: "Posts with hashtags, @mentions, image embeds, and real-time likes. Your school's conversation in one place.",
    gradient: "from-indigo-500 to-violet-500",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    title: "Built-In Moderation",
    desc: "Automatic profanity detection plus a dedicated moderation dashboard for teachers and admins.",
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
    title: "Follow & Explore",
    desc: "Follow classmates and teachers for a personalized feed. Discover the whole school community on the Explore page.",
    gradient: "from-sky-500 to-blue-500",
    bg: "bg-sky-50",
    text: "text-sky-600",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z" />
      </svg>
    ),
    title: "Custom Branding",
    desc: "Your school's colors and identity throughout. Each organization gets its own fully branded experience.",
    gradient: "from-pink-500 to-rose-500",
    bg: "bg-pink-50",
    text: "text-pink-600",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
    title: "Live School Calendar",
    desc: "Connect any RSS or iCal feed and surface upcoming events right in the sidebar — always in sync.",
    gradient: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    text: "text-amber-600",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
      </svg>
    ),
    title: "5-Minute Setup",
    desc: "Guided onboarding wizard. Enter your school details, pick your colors, connect your calendar — done.",
    gradient: "from-violet-500 to-purple-500",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
];

const PERSONAS = [
  {
    key: "students",
    label: "Students",
    emoji: "🎒",
    headline: "Your school, your voice.",
    points: [
      "Post updates, photos, and ideas to your whole school",
      "Follow classmates and teachers for a personalized feed",
      "Use #hashtags and @mentions to reach the right people",
      "Like and engage with posts from people you care about",
    ],
  },
  {
    key: "teachers",
    label: "Teachers",
    emoji: "📚",
    headline: "Reach your students instantly.",
    points: [
      "Announce assignments, schedule changes, and reminders",
      "Monitor and moderate student content from one dashboard",
      "See at a glance which posts need attention",
      "Stay part of the school community without extra apps",
    ],
  },
  {
    key: "admins",
    label: "Admins",
    emoji: "🏫",
    headline: "Your school, your platform.",
    points: [
      "Full org onboarding in under 5 minutes",
      "Custom branding — colors, logo, your school's identity",
      "Email domain auto-join so students sign up effortlessly",
      "Connect Google login or email/password — your choice",
    ],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function MockPostCard({ post, delay = 0 }: { post: typeof MOCK_FEED[0]; delay?: number }) {
  return (
    <div
      className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex flex-col gap-2"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
          style={{ backgroundColor: post.color }}>
          {post.avatar}
        </div>
        <div>
          <p className="text-xs font-semibold text-slate-700 leading-none">{post.user}</p>
          <p className="text-xs text-slate-400">@{post.handle}</p>
        </div>
        {post.tag && (
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-500 font-medium">{post.tag}</span>
        )}
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">{post.text}</p>
      <div className="flex items-center gap-1 text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-rose-400">
          <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
        </svg>
        <span className="text-xs">{post.likes}</span>
      </div>
    </div>
  );
}

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // If already in view on mount, fire immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { setVisible(true); return; }
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const DEMO_COLORS = [
  { name: "Indigo",  hex: "#6366f1" },
  { name: "Crimson", hex: "#dc2626" },
  { name: "Forest",  hex: "#16a34a" },
  { name: "Navy",    hex: "#1e40af" },
  { name: "Gold",    hex: "#d97706" },
  { name: "Violet",  hex: "#7c3aed" },
  { name: "Teal",    hex: "#0d9488" },
  { name: "Rose",    hex: "#e11d48" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [demoColorIdx, setDemoColorIdx] = useState(0);
  const [demoName, setDemoName] = useState("Westview High");

  const demoColor = DEMO_COLORS[demoColorIdx];

  const heroRef = useRef<HTMLElement>(null);
  const { ref: featuresRef, visible: featuresVisible } = useInView();
  const { ref: personaRef, visible: personaVisible } = useInView();

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <main className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .opacity-0.translate-y-4 { transition: opacity 0.5s ease, transform 0.5s ease; }
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        .fade-up { animation: fadeSlideUp 0.6s ease both; }
        .float-card { animation: floatY 5s ease-in-out infinite; }
      `}</style>

      {/* ── Sticky Nav ── */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-xl bg-gradient-to-r from-indigo-500 to-blue-400 bg-clip-text text-transparent">
            board
          </span>
          <div className="flex items-center gap-3">
            <Link href="/api/auth/login"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-4 py-1.5">
              Log in
            </Link>
            <Link href="/onboard"
              className="text-sm font-semibold px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white shadow-sm hover:shadow-indigo-200 hover:shadow-md transition-all">
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section ref={heroRef} className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-blue-50/30">

        {/* Background orbs — parallax on mouse */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-10 right-[20%] w-[500px] h-[500px] bg-indigo-200/20 rounded-full blur-3xl"
            style={{ transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -20}px)` }} />
          <div className="absolute bottom-10 left-[10%] w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"
            style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 15}px)` }} />
          <div className="absolute top-1/2 right-[5%] w-48 h-48 bg-violet-200/20 rounded-full blur-2xl"
            style={{ transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -25}px)` }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Copy */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-xs text-indigo-600 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
              Built for schools. Ready today.
            </div>

            <div>
              <h1 className="text-6xl lg:text-7xl font-extrabold text-slate-800 leading-[1.05] tracking-tight">
                Social<br />
                <span className="bg-gradient-to-r from-indigo-500 to-blue-400 bg-clip-text text-transparent">
                  better.
                </span>
              </h1>
              <p className="mt-5 text-xl text-slate-500 leading-relaxed max-w-md">
                The modern community platform built for your school. Share ideas, stay connected, and keep everyone on the same page — all in one safe place.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/onboard"
                className="px-7 py-3.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-semibold text-base shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:scale-[1.02] transition-all">
                Get started free →
              </Link>
              <Link href="/api/auth/login"
                className="px-7 py-3.5 rounded-full border-2 border-slate-200 text-slate-600 font-semibold text-base hover:border-indigo-300 hover:text-indigo-600 transition-all">
                Log in
              </Link>
            </div>

            <p className="text-sm text-slate-400">No credit card required · 5-minute setup · Works with Google SSO</p>
          </div>

          {/* Right: Floating mock UI */}
          <div className="relative hidden lg:flex justify-center items-center"
            style={{ transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 6}px)`, transition: "transform 0.1s ease-out" }}>

            {/* Browser chrome */}
            <div className="float-card w-full max-w-sm bg-white rounded-2xl shadow-2xl shadow-indigo-200/40 border border-slate-100 overflow-hidden">
              {/* Browser bar */}
              <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-50 border-b border-slate-100">
                <div className="w-3 h-3 rounded-full bg-red-400/70" />
                <div className="w-3 h-3 rounded-full bg-amber-400/70" />
                <div className="w-3 h-3 rounded-full bg-green-400/70" />
                <div className="mx-auto flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-3 py-0.5 text-xs text-slate-400 w-44 justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-slate-300">
                    <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
                  </svg>
                  board.school/app
                </div>
              </div>

              {/* Feed */}
              <div className="p-3 space-y-2.5 max-h-80 overflow-hidden">
                {MOCK_FEED.slice(0, 4).map((post, i) => (
                  <MockPostCard key={i} post={post} delay={i * 80} />
                ))}
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-lg shadow-emerald-100 border border-emerald-100 px-3 py-2 flex items-center gap-2 float-card" style={{ animationDelay: "0.8s" }}>
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-emerald-600">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-700">Post approved</p>
                <p className="text-xs text-slate-400">Moderation passed</p>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl shadow-lg shadow-indigo-100 border border-indigo-100 px-3 py-2 flex items-center gap-2 float-card" style={{ animationDelay: "1.4s" }}>
              <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">+</div>
              <div>
                <p className="text-xs font-semibold text-slate-700">3 new followers</p>
                <p className="text-xs text-slate-400">from your school</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive Branding Demo ── */}
      <section className="border-y border-slate-100 bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold mb-3 border border-indigo-100">Interactive demo</span>
            <h2 className="text-3xl font-extrabold text-slate-800">Make it yours — instantly</h2>
            <p className="mt-2 text-slate-400 text-base">Pick your school&apos;s color and see your branded board come to life.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* Controls */}
            <div className="space-y-6">
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-3">School name</label>
                <input
                  type="text"
                  value={demoName}
                  onChange={e => setDemoName(e.target.value)}
                  maxLength={30}
                  placeholder="Your school name"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 transition"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-3">Brand color</label>
                <div className="flex flex-wrap gap-3">
                  {DEMO_COLORS.map((c, i) => (
                    <button
                      key={c.name}
                      title={c.name}
                      onClick={() => setDemoColorIdx(i)}
                      className="relative w-9 h-9 rounded-full transition-all hover:scale-110 focus:outline-none"
                      style={{ backgroundColor: c.hex }}
                    >
                      {demoColorIdx === i && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4">
                            <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                          </svg>
                        </span>
                      )}
                    </button>
                  ))}
                  {/* Custom color picker */}
                  <label title="Custom color" className="relative w-9 h-9 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center cursor-pointer hover:border-slate-400 transition overflow-hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 text-slate-400">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                    <input
                      type="color"
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      onChange={e => {
                        DEMO_COLORS[DEMO_COLORS.length - 1] = { name: "Custom", hex: e.target.value };
                        setDemoColorIdx(DEMO_COLORS.length - 1);
                      }}
                    />
                  </label>
                </div>
              </div>
              <p className="text-xs text-slate-400">This is exactly how your school&apos;s board will look. Change it any time in settings.</p>
            </div>

            {/* Live preview */}
            <div className="transition-all duration-300">
              <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">

                {/* Mini nav */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100" style={{ borderTopColor: demoColor.hex, borderTopWidth: 3 }}>
                  <span className="font-bold text-sm" style={{ color: demoColor.hex }}>{demoName || "Your School"}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">Home</span>
                    <span className="text-xs text-slate-400">Explore</span>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: demoColor.hex }}>Y</div>
                  </div>
                </div>

                {/* Greeting */}
                <div className="px-4 pt-4 pb-2 border-b border-slate-50">
                  <p className="text-sm font-bold text-slate-700">Good morning, Alex.</p>
                </div>

                {/* Mock post */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: demoColor.hex }}>M</div>
                    <div>
                      <p className="text-xs font-semibold text-slate-700">Ms. Rivera</p>
                      <p className="text-xs text-slate-400">@mrivera</p>
                    </div>
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${demoColor.hex}22`, color: demoColor.hex }}>teacher</span>
                  </div>
                  <p className="text-xs text-slate-600">Great work on today&apos;s presentations! Grades posted by Friday. 🎉</p>
                  <div className="flex items-center gap-3 pt-1">
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-rose-400"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" /></svg>
                      31
                    </div>
                    <button className="text-xs px-3 py-1 rounded-full font-semibold text-white transition-all hover:opacity-90" style={{ backgroundColor: demoColor.hex }}>Follow</button>
                  </div>

                  {/* Post compose bar */}
                  <div className="mt-2 flex items-center gap-2 border border-slate-100 rounded-xl px-3 py-2 bg-slate-50">
                    <div className="w-6 h-6 rounded-full flex-shrink-0" style={{ backgroundColor: `${demoColor.hex}33` }} />
                    <span className="text-xs text-slate-400 flex-1">Share something with {demoName || "your school"}…</span>
                    <button className="text-xs font-semibold px-3 py-1 rounded-full text-white" style={{ backgroundColor: demoColor.hex }}>Post</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div ref={featuresRef} className={`text-center mb-14 ${featuresVisible ? "fade-up" : "opacity-0 translate-y-4"}`}>
            <h2 className="text-4xl font-extrabold text-slate-800">Everything your school needs</h2>
            <p className="mt-3 text-lg text-slate-400 max-w-xl mx-auto">
              Built from the ground up for academic communities. Not a general social app — a purpose-built platform.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`group relative bg-white rounded-2xl p-6 border border-slate-100 cursor-default transition-all duration-300 ${featuresVisible ? "fade-up" : "opacity-0 translate-y-4"} ${hoveredFeature === i ? "shadow-xl -translate-y-1 border-transparent" : "shadow-sm hover:shadow-md"}`}
                style={{ animationDelay: `${i * 80}ms` }}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                {hoveredFeature === i && (
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${f.gradient} opacity-5 pointer-events-none`} />
                )}
                <div className={`w-11 h-11 rounded-xl ${f.bg} ${f.text} flex items-center justify-center mb-4`}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-1.5">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Persona tabs ── */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div ref={personaRef} className={`text-center mb-12 ${personaVisible ? "fade-up" : "opacity-0 translate-y-4"}`}>
            <h2 className="text-4xl font-extrabold text-slate-800">Built for everyone in your school</h2>
            <p className="mt-3 text-lg text-slate-400">One platform, every role.</p>
          </div>

          {/* Tab buttons */}
          <div className="flex justify-center gap-2 mb-10">
            {PERSONAS.map((p, i) => (
              <button
                key={p.key}
                onClick={() => setActiveTab(i)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${activeTab === i ? "bg-gradient-to-r from-indigo-500 to-blue-400 text-white shadow-md shadow-indigo-200" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
              >
                <span>{p.emoji}</span> {p.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div key={activeTab} className="fade-up space-y-5">
              <h3 className="text-3xl font-extrabold text-slate-800">{PERSONAS[activeTab].headline}</h3>
              <ul className="space-y-3">
                {PERSONAS[activeTab].points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-blue-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-white">
                        <path fillRule="evenodd" d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-600 leading-snug">{pt}</span>
                  </li>
                ))}
              </ul>
              <Link href="/onboard"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 text-white font-semibold text-sm shadow hover:shadow-indigo-200 hover:scale-[1.02] transition-all">
                Get started →
              </Link>
            </div>

            {/* Mini mock for each tab */}
            <div key={`mock-${activeTab}`} className="fade-up hidden lg:block">
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 space-y-3">
                {activeTab === 0 && MOCK_FEED.filter(p => !p.tag).slice(0, 3).map((p, i) => <MockPostCard key={i} post={p} delay={i * 60} />)}
                {activeTab === 1 && MOCK_FEED.filter(p => p.tag === "teacher").map((p, i) => <MockPostCard key={i} post={p} delay={i * 60} />)}
                {activeTab === 2 && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-xl p-4 border border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Org Settings</p>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded bg-indigo-500" />
                        <span className="text-sm text-slate-700 font-medium">Westview High School</span>
                      </div>
                      <div className="text-xs text-slate-400">@westview.edu · Google SSO enabled</div>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-amber-100">
                      <p className="text-xs font-semibold text-amber-600 mb-1">⚠ 2 posts need review</p>
                      <p className="text-xs text-slate-400">Flagged by moderation system</p>
                    </div>
                    <MockPostCard post={MOCK_FEED[2]} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 bg-gradient-to-br from-indigo-600 via-indigo-500 to-blue-500 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-5xl font-extrabold text-white leading-tight">
            Ready to bring your school online?
          </h2>
          <p className="text-xl text-indigo-100">
            Set up in under 5 minutes. No credit card required.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href="/onboard"
              className="px-8 py-4 rounded-full bg-white text-indigo-600 font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
              Get started free →
            </Link>
            <Link href="/api/auth/login"
              className="px-8 py-4 rounded-full border-2 border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all">
              Log in
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-900 text-slate-500 text-sm px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-bold text-lg bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">board</span>
          <span>© {new Date().getFullYear()} Board. Built for schools.</span>
          <div className="flex gap-5">
            <Link href="/onboard" className="hover:text-slate-300 transition-colors">Get started</Link>
            <Link href="/api/auth/login" className="hover:text-slate-300 transition-colors">Log in</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
