"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const careerJourney = [
    {
      company: "Pebl",
      role: "Vice President of Engineering, Growth",
      duration: "Jan 2024 - Present",
      highlight: "Leading growth engineering with product velocity and customer impact.",
    },
    {
      company: "Velocity Global",
      role: "Vice President of Engineering, Global Payroll and Financial Management",
      duration: "Jan 2024 - Jan 2025",
      highlight: "Scaled global financial systems and engineering execution.",
    },
    {
      company: "Flexport",
      role: "Head of Engineering, Customer Platform, Trade and Financial Services",
      duration: "May 2022 - Oct 2023",
      highlight: "Grew teams from 18 to 100+ and launched financing and insurance products.",
    },
    {
      company: "Google",
      role: "Engineering Leader",
      duration: "Sep 2019 - May 2022",
      highlight: "Built identity APIs for multi-user Assistant experiences across devices.",
    },
    {
      company: "LendingClub",
      role: "Senior Director and Director of Engineering",
      duration: "May 2015 - Aug 2019",
      highlight: "Scaled lending products to high-volume originations while growing orgs.",
    },
    {
      company: "Intuit",
      role: "Senior Engineering Manager and Co-Founder, SparkRent",
      duration: "Nov 2008 - Apr 2015",
      highlight: "Drove SparkRent from idea to fast-growing business with award-winning outcomes.",
    },
    {
      company: "Autodesk, Alphasoft, and TCS",
      role: "Solution Architect and Software Engineer",
      duration: "Jul 1998 - Nov 2008",
      highlight: "Built early mobile, location, and enterprise systems foundations.",
    },
  ];

  const focusAreas = [
    "Growth Engineering and Product-Led Execution",
    "High-Performance Global Team Building",
    "Consumer Platforms and Financial Technology",
    "Mobile, Payments, and Proximity Technologies",
    "Microservices Architecture and Platform Strategy",
    "Lean Startup Product Development",
  ];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi, I am Ajay's digital twin. Ask me anything about my career journey, leadership style, or key accomplishments.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const latestMessageRef = useRef<HTMLDivElement | null>(null);

  const canSend = input.trim().length > 0 && !isLoading;

  useEffect(() => {
    latestMessageRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  async function sendMessage() {
    if (!canSend) return;

    const userMessage: ChatMessage = { role: "user", content: input.trim() };
    setInput("");
    setError(null);
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/digital-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Request failed.");
      }

      if (!data.reply) {
        throw new Error("The assistant returned an empty response.");
      }

      const reply = data.reply;
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await sendMessage();
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (canSend) {
        void sendMessage();
      }
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="relative mx-auto flex w-full max-w-7xl flex-col gap-20 px-6 py-10 md:px-10 lg:px-14">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[-15%] top-[-15%] h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-violet-600/20 blur-3xl" />
        </div>

        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-slate-800/70 p-8 shadow-2xl shadow-cyan-950/40 md:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-2xl" />
          <p className="mb-6 inline-flex rounded-full border border-cyan-400/30 bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
            Enterprise meets edgy
          </p>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Ajay Tripathi
            <span className="block bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
              VP Growth Engineering
            </span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg">
            Technology leader and builder of high-performing product engineering
            organizations. I partner strategy with execution to launch impactful
            consumer and fintech experiences at scale.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://www.linkedin.com/in/ajay-tripathi-4312a22"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cyan-300/40 bg-cyan-400/15 px-6 py-3 text-sm font-semibold text-cyan-100 transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-400/25 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              View LinkedIn
            </a>
            <a
              href="mailto:aj76us@gmail.com"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-slate-800/40 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Experience</p>
              <p className="mt-1 text-2xl font-semibold text-white">25+ years</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-800/40 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Patents</p>
              <p className="mt-1 text-2xl font-semibold text-white">Multiple</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-800/40 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">Leadership</p>
              <p className="mt-1 text-2xl font-semibold text-white">Global teams</p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.25fr_1fr]">
          <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur-sm">
            <h2 className="text-2xl font-semibold text-white">About me</h2>
            <p className="mt-4 leading-relaxed text-slate-300">
              I am an experienced, hands-on technology executive with a track
              record across growth engineering, consumer products, financial
              services, mobile platforms, and distributed systems. I thrive at
              the intersection of product intuition and technical depth, building
              organizations that move fast while staying resilient.
            </p>
            <p className="mt-4 leading-relaxed text-slate-300">
              My leadership style is grounded in Lean Startup principles:
              understand customer pain deeply, ship quickly, measure outcomes,
              and scale what works.
            </p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h2 className="text-2xl font-semibold text-white">Focus areas</h2>
            <ul className="mt-4 space-y-3">
              {focusAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-xl border border-white/10 bg-slate-800/60 px-4 py-3 text-sm text-slate-200"
                >
                  {area}
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">
            Career journey
          </h2>
          <div className="mt-8 space-y-5">
            {careerJourney.map((item) => (
              <article
                key={`${item.company}-${item.duration}`}
                className="rounded-2xl border border-white/10 bg-slate-800/50 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-slate-800/70"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                  <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                  <p className="text-sm font-medium text-cyan-200">{item.duration}</p>
                </div>
                <p className="mt-1 text-sm uppercase tracking-[0.12em] text-slate-400">
                  {item.company}
                </p>
                <p className="mt-3 text-slate-300">{item.highlight}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-white/10 bg-slate-900/70 p-8">
            <h2 className="text-2xl font-semibold text-white">Highlights</h2>
            <ul className="mt-5 space-y-3 text-slate-300">
              <li>Scott Cook Innovation Award recipient (2013)</li>
              <li>Multiple patents in mobile payments and device classification</li>
              <li>Built and scaled global engineering teams across geographies</li>
              <li>
                Delivered measurable outcomes across fintech, logistics, and
                consumer experiences
              </li>
            </ul>
          </article>
          <article className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-8">
            <h2 className="text-2xl font-semibold text-white">Portfolio</h2>
            <p className="mt-4 text-slate-300">
              A curated portfolio of projects, talks, and leadership case studies
              will be added here.
            </p>
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="mt-8 inline-flex cursor-not-allowed rounded-full border border-violet-300/30 bg-violet-400/10 px-6 py-3 text-sm font-semibold text-violet-100/80 transition duration-300"
            >
              Portfolio coming soon
            </button>
          </article>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 md:p-10">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white md:text-3xl">
                Chat with my digital twin
              </h2>
              <p className="mt-2 text-slate-300">
                Ask about my career path, leadership approach, domain expertise, and
                notable outcomes.
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-cyan-200">
              Powered by OpenRouter
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
            <div
              role="log"
              aria-live="polite"
              aria-relevant="additions text"
              className="max-h-[24rem] space-y-3 overflow-y-auto pr-1"
            >
              {messages.map((message, idx) => (
                <div
                  key={`${message.role}-${idx}`}
                  className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "assistant"
                      ? "mr-6 border border-cyan-300/20 bg-cyan-500/10 text-cyan-50"
                      : "ml-6 border border-violet-300/25 bg-violet-500/10 text-violet-50"
                  }`}
                >
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] opacity-70">
                    {message.role === "assistant" ? "Ajay Digital Twin" : "You"}
                  </p>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              ))}
              {isLoading ? (
                <div className="mr-6 rounded-xl border border-cyan-300/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] opacity-70">
                    Ajay Digital Twin
                  </p>
                  <p>Thinking...</p>
                </div>
              ) : null}
              <div ref={latestMessageRef} />
            </div>

            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
              <label htmlFor="digital-twin-question" className="sr-only">
                Ask Ajay&apos;s digital twin
              </label>
              <textarea
                id="digital-twin-question"
                aria-label="Ask Ajay's digital twin"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Example: What are your biggest leadership lessons from scaling teams globally?"
                rows={3}
                className="w-full resize-y rounded-xl border border-white/15 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition placeholder:text-slate-300 focus:border-cyan-300/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
              />
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  This assistant is tuned for career and professional questions.
                </p>
                <button
                  type="submit"
                  disabled={!canSend}
                  className="rounded-full border border-cyan-300/40 bg-cyan-400/15 px-5 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/25 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? "Sending..." : "Ask"}
                </button>
              </div>
            </form>
            {error ? (
              <p className="mt-3 text-sm text-rose-300">
                {error}
              </p>
            ) : null}
          </div>
        </section>

        <footer className="border-t border-white/10 pt-8 text-sm text-slate-400">
          Built with Next.js. Designed to balance executive clarity with modern edge.
        </footer>
      </main>
    </div>
  );
}
