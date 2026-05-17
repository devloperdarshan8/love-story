"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { FiHeart } from "react-icons/fi";
import confetti from "canvas-confetti";

const loveStartDate = new Date("2024-05-03T00:00:00");
const heroMessage = "Sorry Khushboo ❤️";

const lovePages = [
  {
    title: "My Promise To You",
    text: "May 17, 2026\n\nMy Dearest Khushboo,\n\nI sit down to write this letter with a heart full of emotions and words that have been waiting to escape for so long. Since the moment our journey began on May 3rd, 2024, my life has been transformed in ways I never thought possible.\n\nEvery smile of yours has become the light that guides my darkest days. Your presence is not just a comfort—it is my sanctuary. When I am with you, the entire world fades away, and all that matters is this moment we are creating together.\n\nI want you to know that you are not just my love; you are my home. You are the person I want to build dreams with, the hand I want to hold through every storm, and the reason my heart beats with purpose.\n\nToday, I ask you to promise me forever. Not just as my girlfriend, but as my partner in every adventure life throws our way. I promise to love you not just in perfect moments, but in the messy, real, raw moments too.\n\nWith all my love and devotion,\n\nForever yours,\nYour Love ❤️",
  },
];

function getLoveTimer() {
  const now = new Date();
  let years = now.getFullYear() - loveStartDate.getFullYear();
  let months = now.getMonth() - loveStartDate.getMonth();
  let days = now.getDate() - loveStartDate.getDate();
  let hours = now.getHours() - loveStartDate.getHours();
  let minutes = now.getMinutes() - loveStartDate.getMinutes();
  let seconds = now.getSeconds() - loveStartDate.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += previousMonth;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days, hours, minutes, seconds };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

const floatingHearts = Array.from({ length: 12 }, (_, index) => ({
  id: index,
  size: 10 + Math.round(Math.random() * 14),
  left: 5 + Math.round(Math.random() * 90),
  delay: Math.random() * 6,
  duration: 8 + Math.random() * 8,
}));

export default function Home() {
  const storyRef = useRef<HTMLDivElement>(null);
  const proposalRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  const [heroText, setHeroText] = useState("");
  const [heroTouched, setHeroTouched] = useState(false);
  const [timer, setTimer] = useState(getLoveTimer());
  const [proposalAccepted, setProposalAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noMessage, setNoMessage] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    if (!proposalAccepted) return;
    let index = 0;
    const text = lovePages[currentPage].text;
    setDisplayedText("");
    const interval = window.setInterval(() => {
      if (index <= text.length) {
        setDisplayedText(text.slice(0, index));
        index += 1;
      } else {
        window.clearInterval(interval);
      }
    }, 35);
    return () => window.clearInterval(interval);
  }, [currentPage, proposalAccepted]);

  useEffect(() => {
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setHeroText(heroMessage.slice(0, index));
      if (index >= heroMessage.length) {
        window.clearInterval(interval);
      }
    }, 120);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimer(getLoveTimer());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleHeroTouch = () => {
    if (heroTouched) return;
    setHeroTouched(true);
    confetti({ particleCount: 120, spread: 90, startVelocity: 30, origin: { y: 0.4 } });
    setTimeout(() => {
      storyRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  const moveNoButton = () => {
    setNoCount((prev) => {
      const next = prev + 1;
      if (next >= 3) {
        setNoMessage("Please don’t say no, I’m just teasing 😭❤️");
      }
      return next;
    });

    const maxOffset = 32;
    setNoPosition({
      x: Math.round((Math.random() - 0.5) * maxOffset),
      y: Math.round((Math.random() - 0.5) * maxOffset),
    });
  };

  const handleYes = () => {
    if (!proposalAccepted) {
      setProposalAccepted(true);
      confetti({ particleCount: 160, spread: 110, startVelocity: 35, origin: { y: 0.3 } });
      setTimeout(() => bookRef.current?.scrollIntoView({ behavior: "smooth" }), 400);
    }
  };

  const heartParticles = useMemo(
    () =>
      floatingHearts.map((heart) => (
        <span
          key={heart.id}
          className="heart absolute text-[1.1rem] text-pink-200 opacity-80"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}px`,
          }}
        >
          ❤️
        </span>
      )),
    []
  );

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#fff5f7] via-[#ffe4ec] to-[#ffd0d8] text-[#4b1a33]">
      <div className="absolute inset-0 hero-background"></div>
      <div className="fixed inset-0 pointer-events-none opacity-50">{heartParticles}</div>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-4 py-6 sm:px-6 lg:px-8">
        <section
          className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#240226]/95 via-[#18011a]/95 to-[#0c0410]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10"
          onClick={handleHeroTouch}
          onTouchStart={handleHeroTouch}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,166,202,0.18),transparent_25%),radial-gradient(circle_at_30%_20%,rgba(163,103,255,0.12),transparent_22%),linear-gradient(180deg,rgba(35,2,24,0.72),rgba(9,1,17,0.95))]" />
          <div className="absolute inset-x-0 bottom-0 top-0 bg-[linear-gradient(180deg,transparent_0%,#090111_90%)]" />
          <div className="relative flex w-full flex-col items-center gap-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="font-display text-4xl font-semibold tracking-[0.03em] text-white sm:text-5xl md:text-6xl"
            >
              {heroText}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="max-w-xl text-sm leading-7 text-pink-100/90 sm:text-base"
            >
              I created this experience especially for you with care and love.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-sm uppercase tracking-[0.24em] text-[#7b4352]"
            >
            </motion.div>
            <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
              <div className="h-24 w-24 animate-ping rounded-full bg-pink-300/10" />
            </div>
          </div>
        </section>

        <section ref={storyRef} className="relative overflow-hidden rounded-[32px] border border-white/20 bg-gradient-to-br from-[#260232]/95 via-[#190228]/95 to-[#0e0814]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,99,203,0.2),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(138,92,255,0.16),transparent_24%)]" />
          <div className="relative">
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-[18px] bg-white/10 px-4 py-2 text-sm text-pink-100/95 backdrop-blur">
                <FiHeart className="h-4 w-4 text-pink-200" />
                use with first message 
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Every second since 3rd May 2024 ❤️
              </h2>
              <p className="max-w-xl text-base leading-8 text-pink-100/90">
                A live timer for our journey together — counting every heartbeat, every laugh, and every soft moment.
              </p>
            </div>

            <div className="mt-10 overflow-x-auto pb-3">
              <div className="flex gap-4 min-w-max">
                {[
                  { label: "Years", value: timer.years },
                  { label: "Months", value: timer.months },
                  { label: "Days", value: timer.days },
                  { label: "Hours", value: timer.hours },
                  { label: "Minutes", value: timer.minutes },
                  { label: "Seconds", value: timer.seconds },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="glass-soft min-w-[120px] rounded-3xl p-5 text-center shadow-[0_20px_60px_rgba(255,255,255,0.05)]"
                  >
                    <p className="text-4xl font-semibold text-white">{pad(item.value)}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] text-pink-100/80">
                      {item.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <p className="mt-10 text-center text-lg leading-8 text-pink-100/80">
              And I still fall for you every single day ❤️
            </p>
          </div>
        </section>

        <section ref={proposalRef} className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#22011f]/80 via-[#12001c]/70 to-[#090110]/95 p-6 shadow-[0_40px_120px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,43,127,0.18),transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(255,184,214,0.14),transparent_20%)]" />
          <div className="relative flex flex-col items-center gap-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-[18px] bg-white/10 px-4 py-2 text-sm text-pink-100/90 backdrop-blur">
              <FiHeart className="h-4 w-4 text-fuchsia-300" />
              Proposal
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Do You Love Me? ❤️
            </h2>
            <p className="max-w-lg text-base leading-8 text-pink-100/80">
              This moment is only for us. I want to spend every sunrise and every fight learning to love you more.
            </p>

            <div className="relative mt-8 flex w-full flex-wrap items-center justify-center gap-3">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={handleYes}
                className="inline-flex w-[48%] min-h-[56px] min-w-[140px] items-center justify-center rounded-2xl border border-pink-300/30 bg-pink-500/15 text-base font-semibold text-pink-50 shadow-[0_18px_80px_rgba(255,20,147,0.18)] transition hover:border-pink-200/40 hover:bg-pink-500/20"
              >
                YES ❤️
              </motion.button>
              <span className="h-10 w-px bg-white/20" />
              <motion.button
                whileTap={{ scale: 0.95 }}
                onTouchStart={moveNoButton}
                onClick={moveNoButton}
                className="relative inline-flex w-[48%] min-h-[56px] min-w-[140px] items-center justify-center rounded-2xl border border-fuchsia-200/30 bg-white/10 px-5 py-3 text-base font-semibold text-white shadow-[0_16px_50px_rgba(255,255,255,0.1)] transition"
                style={{ transform: `translate(${noPosition.x}px, ${noPosition.y}px)` }}
              >
                NO 😈
              </motion.button>
            </div>

            {noMessage && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 max-w-md rounded-3xl border border-pink-200/10 bg-white/10 px-5 py-4 text-sm text-pink-100/90"
              >
                {noMessage}
              </motion.p>
            )}
          </div>
        </section>

        <AnimatePresence>
          {proposalAccepted && (
            <motion.section
              ref={bookRef}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#050309] via-[#1a0819] to-[#22082a] p-6 shadow-[0_40px_160px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,120,220,0.12),transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(73,15,70,0.2),transparent_24%)]" />
              <div className="relative mx-auto flex max-w-5xl flex-col gap-8">
                <div className="space-y-3 text-center">
                  <span className="inline-flex items-center gap-2 rounded-[18px] bg-white/10 px-4 py-2 text-sm text-pink-100/90 backdrop-blur">
                    <FiHeart className="h-4 w-4 text-pink-300" />
                    khushboo's love book  
                  </span>
                  <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    My Promise To You 💍
                  </h2>
                  <p className="mx-auto max-w-2xl text-base leading-8 text-pink-100/80">
                    This is our little book of feelings — written from the heart, in the hope that you will feel how much I cherish you.
                  </p>
                </div>

                <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#10020f] via-[#190725] to-[#250a28] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.35)] sm:p-8">
                  <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#9b1a5a] via-[#d53a84] to-[#ff6fa2] opacity-90" />
                  <div className="relative space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm uppercase tracking-[0.32em] text-pink-200"></p>
                      <h3 className="text-2xl font-semibold text-white sm:text-3xl">A Letter For You, Khushboo ❤️</h3>
                    </div>

                    <motion.div
                      key={currentPage}
                      initial={{ opacity: 0, y: 24, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="rounded-[20px] border border-white/10 bg-[#09050d] px-4 py-6 text-left shadow-[0_24px_70px_rgba(0,0,0,0.24)] sm:px-6 sm:py-8"
                    >
                      <p className="whitespace-pre-line text-sm leading-7 text-[#f7edf4] sm:text-base sm:leading-8">{displayedText}</p>
                      <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-[#ff7bb7]"></span>
                    </motion.div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
                        disabled={currentPage === 0}
                        className="rounded-2xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-medium text-[#4b1a33] transition hover:border-rose-300 hover:bg-[#ffe5ec] disabled:cursor-not-allowed disabled:opacity-30 sm:px-5 sm:py-3"
                      >
                        ← Previous
                      </button>
                      <p className="text-center text-xs font-medium text-[#7b4352] sm:text-sm">Page {currentPage + 1} of {lovePages.length}</p>
                      <button
                        type="button"
                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, lovePages.length - 1))}
                        disabled={currentPage === lovePages.length - 1}
                        className="rounded-2xl border border-rose-300 bg-[#ffe5ec] px-4 py-2.5 text-sm font-medium text-[#4b1a33] transition hover:border-rose-400 hover:bg-[#fff0f3] disabled:cursor-not-allowed disabled:opacity-30 sm:px-5 sm:py-3"
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
