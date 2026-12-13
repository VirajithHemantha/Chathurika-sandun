import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, MapPin, Phone, Calendar, Clock, ChevronDown } from "lucide-react";
import { displayName, readGuestFromLocation } from "./guest";

const INVITATION = {
  couple: {
    bride: "චතුරිකා",
    groom: "සඳුන්",
  },
  date: {
    countdownTarget: "2027-01-18T10:00:00+05:30",
  },
  time: {
    start: { si: "පෙ.ව. 10:00", en: "10:00 A.M." },
    poruwa: { si: "පෙ.ව. 10:30", en: "10:30 A.M." },
    end: { si: "ප.ව. 4:00", en: "4:00 P.M." },
  },
  venue: {
    name: "එමිලියානා රෝයල් ලක්ෂරි හොටෙල් ඇන්ඩ් බැන්කට්",
    nameEn: "Emiliana Royal Luxury Hotel & Banquet",
    address: "පුත්තලම පාර, ගලගෙදර, වාරියපොළ.",
    addressEn: "Puttalam Road, Galagedara, Wariyapola.",
    mapQuery: "Emiliana Royal Luxury Hotel & Banquet, Puttalam Road, Wariyapola, Sri Lanka",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Emiliana+Royal+Luxury+Hotel+%26+Banquet+Puttalam+Road+Wariyapola+Sri+Lanka",
  },
  contacts: [
    { si: "චතුරිකා", en: "Chathurika", phone: "071 722 6882", tel: "+94717226882" },
    { si: "සඳුන්", en: "Sandun", phone: "070 317 0866", tel: "+94703170866" },
  ],
} as const;

const backgroundMusic = "/Sihilel_Wu_Sihineka-Pravegaya_Movie___Bathiya_And_Santhush_Sarigama_lk.mp3";
const googleScriptUrl =
  "https://script.google.com/macros/s/AKfycbw-iyolG1eUYx3LqFoHD_lvkbiEhmYUjMDX9iErnNW1WwzHbWsk_0kfCUjjj9biBpzASQ/exec";

const publicImagePath = (fileName: string) => `/images/${fileName.replaceAll(" ", "%20")}`;
const preImagePath = (fileName: string) => `/pre/${fileName.replaceAll(" ", "%20")}`;

const PRE_IMAGES = [
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.13.jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.34 (1).jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.34.jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.19.35.jpeg"),
  preImagePath("WhatsApp Image 2026-05-14 at 00.20.09.jpeg"),
];

const HERO_BACKGROUND_IMAGE = PRE_IMAGES[4];
const COUPLE_IMAGES = ["/c1.jpeg", "/c2.jpeg"];

function GuestInvite({ name, lang, className = "" }: { name: string; lang: 'si' | 'en'; className?: string }) {
  const bodyFont = `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`;
  const bodyStyle = { fontFamily: bodyFont, fontWeight: 500, color: "#4A3358", fontSize: "clamp(0.95rem,3.6vw,1.1rem)", lineHeight: 1.7 };
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <div aria-hidden="true" className="flex items-center gap-3" style={{ color: "#9B5FC8" }}>
        <span style={{ width: 34, height: 1, background: "linear-gradient(90deg, transparent, #9B5FC8)" }}></span>
        <span style={{ fontSize: "0.7rem" }}>❖</span>
        <span style={{ width: 34, height: 1, background: "linear-gradient(90deg, #9B5FC8, transparent)" }}></span>
      </div>
      <p className="mt-2 max-w-[24ch]" style={{ fontFamily: "'Cormorant Garamond', 'Noto Sans Sinhala', Georgia, serif", fontStyle: "italic", fontWeight: 600, color: "#6A2C91", fontSize: "clamp(1.3rem,5.2vw,1.7rem)", lineHeight: 1.35 }}>Dear {name}</p>
      <p className="mt-0.5 max-w-[30ch]" style={bodyStyle}>
        {lang === 'si' ? 'අපගේ විශේෂ දිනය අප සමඟ සැමරීමට සාදරයෙන් ආරාධනා කරමු.' : 'We cordially invite you to celebrate our special day with us.'}
      </p>
    </div>
  );
}

function FloatingPetals() {
  const [isLowPowerMode, setIsLowPowerMode] = useState(false);
  const [petals, setPetals] = useState<
    Array<{
      id: number;
      x: number;
      size: number;
      rotation: number;
      duration: number;
      delay: number;
      color: string;
      drift: number;
    }>
  >([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;

    setIsLowPowerMode(reduceMotion || isMobile);

    if (reduceMotion) {
      setPetals([]);
      return;
    }

    const colors = ["#B57EDC", "#E3CCF5", "#6A2C91", "#9B5FC8", "#FBF5FF"];
    const petalCount = isMobile ? 10 : 18;

    const newPetals = Array.from({ length: petalCount }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 7 + 7,
      rotation: Math.random() * 360,
      duration: Math.random() * 11 + 16,
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      drift: Math.random() * 24 - 12,
    }));

    setPetals(newPetals);
  }, []);

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden z-40 ${isLowPowerMode ? "opacity-70" : ""}`}>
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute drop-shadow-[0_2px_10px_rgba(80,30,110,0.3)]"
          style={{ color: petal.color }}
          initial={{
            x: `${petal.x}vw`,
            y: "-10vh",
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={{
            y: "110vh",
            x: `${petal.x + petal.drift}vw`,
            rotate: petal.rotation + (isLowPowerMode ? 360 : 720),
            opacity: [0, 0.9, 0.8, 0],
          }}
          transition={{
            duration: isLowPowerMode ? petal.duration * 1.2 : petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
        >
          <svg width={petal.size} height={petal.size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2C12,2 10,6 10,10C10,14 12,22 12,22C12,22 14,14 14,10C14,6 12,2 12,2Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/** Simple lotus drawn from rotated petals; used as ornament in the countdown. */
function LotusIcon({ size = 28, petals = 7, className = "", style }: { size?: number; petals?: number; className?: string; style?: React.CSSProperties }) {
  const spread = 150;
  // Side petals fan out to ±75°, reaching past x=0/100; this viewBox fits the whole bloom (petals, stroke and base).
  const vb = { x: -25, y: 11, w: 150, h: 84 };
  return (
    <svg width={size} height={(size * vb.h) / vb.w} viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} overflow="visible" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="lotus-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3CCF5" />
          <stop offset="55%" stopColor="#B57EDC" />
          <stop offset="100%" stopColor="#6A2C91" />
        </linearGradient>
      </defs>
      {Array.from({ length: petals }).map((_, i) => {
        const angle = -spread / 2 + (spread / (petals - 1)) * i;
        return (
          <path
            key={i}
            d="M50 88 C38 70 38 40 50 14 C62 40 62 70 50 88 Z"
            fill="url(#lotus-petal)"
            stroke="#FFFBFF"
            strokeWidth="1.2"
            opacity={1 - Math.abs(angle) / 260}
            transform={`rotate(${angle} 50 88)`}
          />
        );
      })}
      <ellipse cx="50" cy="88" rx="10" ry="3.5" fill="#F4C84A" opacity="0.9" />
    </svg>
  );
}

function CountdownTimer({ lang = "si" }: { isDark?: boolean, lang?: "si" | "en" }) {
  const targetDate = new Date(INVITATION.date.countdownTarget).getTime();
  const [timeLeft, setTimeLeft] = useState(targetDate - Date.now());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(targetDate - Date.now()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const t = Math.max(0, timeLeft);
  const days = Math.floor(t / 86400000);
  const hours = Math.floor((t % 86400000) / 3600000);
  const minutes = Math.floor((t % 3600000) / 60000);
  const seconds = Math.floor((t % 60000) / 1000);

  if (timeLeft <= 0) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 flex flex-col items-center gap-3">
        <LotusIcon size={96} petals={9} />
        <p style={{ fontFamily: `'Noto Serif Sinhala', 'Abhaya Libre', serif`, fontWeight: 600, color: "#6A2C91", fontSize: "clamp(1.4rem,5vw,2rem)" }}>
          {lang === "si" ? "අද අපේ සුබ දවසයි!" : "Today is the day!"}
        </p>
      </motion.div>
    );
  }

  // progress = how much of each ring is filled (fraction of its full cycle remaining)
  const stats = [
    { key: "d", label: lang === "si" ? "දින" : "Days", value: days, progress: Math.min(days / 365, 1) },
    { key: "h", label: lang === "si" ? "පැය" : "Hours", value: hours, progress: hours / 24 },
    { key: "m", label: lang === "si" ? "මිනිත්තු" : "Minutes", value: minutes, progress: minutes / 60 },
    { key: "s", label: lang === "si" ? "තත්පර" : "Seconds", value: seconds, progress: seconds / 60 },
  ];

  const R = 42;
  const C = 2 * Math.PI * R;

  return (
    <div className="relative mx-auto mt-8 grid w-full max-w-xl grid-cols-4 gap-2 px-1 sm:gap-5">
      {stats.map((stat, i) => {
        const display = stat.key === "d" ? String(stat.value) : String(stat.value).padStart(2, "0");
        const endAngle = stat.progress * 2 * Math.PI - Math.PI / 2;
        return (
          <motion.div
            key={stat.key}
            initial={{ opacity: 0, y: 26, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.14, type: "spring", stiffness: 90, damping: 14 }}
            className="flex flex-col items-center"
          >
            <LotusIcon size={40} petals={5} className="-mb-2 relative z-10 drop-shadow-[0_3px_6px_rgba(106,44,145,0.25)]" />
            <div className="relative aspect-square w-full max-w-[120px]">
              {/* soft halo; the seconds ring breathes */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-[6%] rounded-full"
                style={{ background: "radial-gradient(circle at 50% 40%, #FFFFFF 0%, #F6EEFC 55%, #E9DAF5 100%)", boxShadow: "0 18px 30px -18px rgba(80,30,110,0.55), inset 0 0 0 1px rgba(155, 95, 200, 0.18)" }}
                animate={stat.key === "s" ? { scale: [1, 1.04, 1] } : undefined}
                transition={stat.key === "s" ? { duration: 1, repeat: Infinity, ease: "easeInOut" } : undefined}
              />
              <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-0">
                <defs>
                  <linearGradient id={`ring-${stat.key}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#C9A3E6" />
                    <stop offset="100%" stopColor="#6A2C91" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(155, 95, 200, 0.15)" strokeWidth="3" />
                <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(155, 95, 200, 0.35)" strokeWidth="0.6" strokeDasharray="1 3.2" transform="scale(1.1) translate(-4.5 -4.5)" />
                <motion.circle
                  cx="50" cy="50" r={R} fill="none"
                  stroke={`url(#ring-${stat.key})`} strokeWidth="3.4" strokeLinecap="round"
                  strokeDasharray={C}
                  initial={false}
                  animate={{ strokeDashoffset: C * (1 - stat.progress) }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  transform="rotate(-90 50 50)"
                />
                <motion.circle
                  r="3.6" fill="#FFFBFF" stroke="#6A2C91" strokeWidth="1.6"
                  initial={false}
                  animate={{ cx: 50 + R * Math.cos(endAngle), cy: 50 + R * Math.sin(endAngle) }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                <div className="relative h-[1.15em] overflow-hidden" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.45rem,6.4vw,2.6rem)", lineHeight: 1.15 }}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={display}
                      className="block tabular-nums"
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    >
                      {display}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
            </div>
            <span className="mt-2 rounded-full px-2.5 py-0.5 text-[0.9rem] font-semibold sm:text-[1rem]" style={{ color: "#6A2C91", background: "rgba(201, 163, 230, 0.28)", border: "1px solid rgba(155, 95, 200, 0.25)" }}>
              {stat.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

function Gallery({ lang = "si" }: { lang?: "si" | "en" }) {
  const marqueeImages = [...PRE_IMAGES, ...PRE_IMAGES, ...PRE_IMAGES];

  return (
    <section className="relative py-14 md:py-40 bg-transparent overflow-hidden">
      <div className="w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 mb-10 md:mb-16 px-6"
        >
          <div className="flex flex-col items-center gap-4">
            <span className="text-[#6A2C91] font-bold tracking-[0.8em] text-sm md:text-base opacity-40 uppercase">
              {lang === 'si' ? 'සුන්දර මොහොත්' : 'Captured Moments'}
            </span>
            <div className="h-px w-16 bg-[#C9A3E6]/30" />
          </div>
          <h2 className="text-5xl md:text-8xl bg-gradient-to-r from-[#9B5FC8] via-[#6A2C91] to-[#9B5FC8] bg-clip-text text-transparent italic leading-none">
            සුන්දර මතක
          </h2>
          <p className="text-[#6A2C91]/70 text-base md:text-lg tracking-[0.3em] font-medium max-w-2xl mx-auto pt-2 leading-loose">
            අපගේ ආදර කතාවේ සුන්දරතම මොහොතක් ඔබ සමඟ බෙදා ගැනීමට අප සතුටින් බලා සිටිමු.
          </p>
        </motion.div>

        <div className="relative flex overflow-x-hidden w-full py-4 mask-gradient">
          <motion.div
            className="flex gap-6 md:gap-10 pr-6 md:pr-10 shrink-0"
            animate={{
              x: [0, "-33.33%"],
            }}
            transition={{
              ease: "linear",
              duration: 25,
              repeat: Infinity,
            }}
          >
            {marqueeImages.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className="relative w-[280px] h-[380px] md:w-[350px] md:h-[480px] shrink-0 overflow-hidden rounded-[2.5rem] shadow-[0_20px_50px_-15px_rgba(106,44,145,0.15)] group"
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700 z-10" />
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-4 rounded-[2rem] z-20 pointer-events-none group-hover:inset-6 transition-all duration-700" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function WeddingInvitation() {
  const [lang, setLang] = useState<'si' | 'en'>('si');
  const [hasStarted, setHasStarted] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAttemptedAutoplay, setHasAttemptedAutoplay] = useState(false);
  const [isPlayingIntroVideo, setIsPlayingIntroVideo] = useState(false);

  const guest = readGuestFromLocation(window.location);

  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    guests: "1",
  });

  const [rsvpStatus, setRsvpStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const audioRef = React.useRef<HTMLAudioElement>(null);

  const closeWebsite = () => {
    audioRef.current?.pause();
    setIsPlaying(false);
    // Browsers only allow closing tabs opened by script, so fall back to the first page when it is refused.
    window.close();
    setIsPlayingIntroVideo(false);
    setHasStarted(false);
    setIsOpened(false);
  };
  const introVideoRef = React.useRef<HTMLVideoElement>(null);

  const submitToGoogleSheet = async (payload: Record<string, string>) => {
    if (!googleScriptUrl) {
      throw new Error("Google Script URL tl ilid ke;");
    }

    const response = await fetch(googleScriptUrl, {
      method: "POST",
      body: new URLSearchParams(payload),
    });

    if (!response.ok) {
      throw new Error("b,a,Su id¾:l fkdùh");
    }

    const result = await response.json().catch(() => null);
    if (result && result.ok === false) {
      throw new Error(result.message || "RSVP failed");
    }
  };

  const handleRsvpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!rsvpForm.name.trim()) {
      setRsvpStatus("error");
      return;
    }

    setRsvpStatus("sending");

    try {
      await submitToGoogleSheet({
        action: "rsvp",
        name: rsvpForm.name.trim(),
        guests: rsvpForm.guests,
        inviteName: guest?.name ?? "",
        salutation: guest ? displayName(guest.name, guest.prefix) : "",
      });

      setRsvpStatus("success");
      setRsvpForm({ name: "", guests: "1" });
    } catch {
      setRsvpStatus("error");
    }
  };



  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    if (isOpened && !isPlaying && !hasAttemptedAutoplay && audioRef.current) {
      setHasAttemptedAutoplay(true);

      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          const playOnInteraction = () => {
            if (audioRef.current && !isPlaying) {
              audioRef.current
                .play()
                .then(() => {
                  setIsPlaying(true);
                  window.removeEventListener("click", playOnInteraction);
                })
                .catch(() => { });
            }
          };

          window.addEventListener("click", playOnInteraction);
        });
    }
  }, [isOpened, isPlaying, hasAttemptedAutoplay]);

  useEffect(() => {
    if (introVideoRef.current && !hasStarted) {
      introVideoRef.current.play().catch((err) => {
        console.log("Intro video autoplay failed:", err);
      });
    }
  }, [hasStarted]);

  return (
    <main
      className={`dl-manel-bold h-[100dvh] w-full bg-[#EFE6F5] transition-all duration-1000 ${isOpened ? "overflow-y-auto overflow-x-hidden" : "overflow-hidden flex items-center justify-center"
        } relative scroll-smooth`}
    >
      <FloatingPetals />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="intro-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.2 } }}
            className="fixed inset-0 z-[100] overflow-hidden bg-[#F5EEFA] flex items-center justify-center"
          >
            {isPlayingIntroVideo ? (
              <div className="fixed inset-0 z-[150] bg-black flex items-center justify-center overflow-hidden">
                <video
                  ref={introVideoRef}
                  playsInline
                  preload="auto"
                  autoPlay
                  muted
                  className="w-full h-full object-cover z-50 absolute inset-0 opacity-80"
                  onEnded={() => {
                    setIsOpened(true);
                    if (audioRef.current && !isPlaying) {
                      audioRef.current.play().then(() => setIsPlaying(true)).catch((err) => console.log("Audio play failed:", err));
                    }
                  }}
                  onError={(e) => { console.error("Video error:", e); setIsOpened(true); }}
                >
                  <source src="/new/Bride_and_groom_walking_together_76b1d62b.mp4" type="video/mp4" />
                </video>

              </div>
            ) : (
              <>
                {/* Scroll photo background: a 1086x1448 box scaled to cover the screen, so the board text stays pinned to the cloth */}
                <div className="absolute inset-0 z-[1] overflow-hidden bg-[#2E3A1F]">
                  <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      width: "max(100vw, calc(100dvh * 1086 / 1448))",
                      height: "max(100dvh, calc(100vw * 1448 / 1086))",
                      backgroundImage: 'url("/new/Golden%20Garden%20Invitation%20Scroll.png")',
                      backgroundSize: "100% 100%",
                      containerType: "inline-size",
                    }}
                  >
                    {/* Hand-painted style text on the cloth board */}
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.4, delay: 0.3 }}
                      className="absolute flex flex-col"
                      style={{ left: "37.5%", width: "28%", top: "17%", height: "54%", color: "#5B2A86", textShadow: "0 1px 0 rgba(255,250,240,0.6)" }}
                    >
                      {lang === 'si' ? (
                        <>
                          {/* Nimsara is a legacy (FM-layout) font: these Latin strings render as සුභ මංගලම්! / චතුරිකා / සහ / සඳුන් */}
                          <p className="font-nimsara text-center" lang="si" aria-label="සුභ මංගලම්!" style={{ fontSize: "6cqw", lineHeight: 1.3, whiteSpace: "nowrap" }}>{"iqN ux.,uaæ"}</p>
                          <p className="font-nimsara" lang="si" aria-label="චතුරිකා" style={{ marginTop: "11cqw", paddingLeft: "2cqw", fontSize: "8.4cqw", lineHeight: 1.3 }}>{"p;=rsld"}</p>
                          <p className="font-nimsara" lang="si" aria-label="සහ" style={{ marginTop: "3.5cqw", paddingLeft: "12cqw", fontSize: "6cqw", lineHeight: 1.3 }}>{"iy"}</p>
                          <p className="font-nimsara" lang="si" aria-label="සඳුන්" style={{ marginTop: "3.5cqw", paddingLeft: "8cqw", fontSize: "8.4cqw", lineHeight: 1.3 }}>{"iªka"}</p>
                        </>
                      ) : (
                        <>
                          <p className="font-english-title text-center italic" style={{ fontSize: "4.2cqw", lineHeight: 1.15 }}>Subha Mangalam!</p>
                          <p className="font-english-title italic" style={{ marginTop: "9cqw", paddingLeft: "3cqw", fontSize: "5.6cqw", lineHeight: 1.1 }}>Chathurika</p>
                          <p className="font-english-title italic" style={{ marginTop: "2cqw", paddingLeft: "13cqw", fontSize: "4.2cqw", lineHeight: 1.1 }}>&amp;</p>
                          <p className="font-english-title italic" style={{ marginTop: "2cqw", paddingLeft: "10cqw", fontSize: "5.6cqw", lineHeight: 1.1 }}>Sandun</p>
                        </>
                      )}
                      {guest && (
                        <p className="mt-auto text-center" style={{ fontFamily: "'Cormorant Garamond', 'Noto Sans Sinhala', Georgia, serif", fontStyle: "italic", fontWeight: 600, fontSize: "2.6cqw", lineHeight: 1.3 }}>
                          Dear {displayName(guest.name, guest.prefix)}
                        </p>
                      )}
                    </motion.div>
                  </div>
                </div>

                <button
                  onClick={toggleMusic}
                  aria-label="Toggle music"
                  title="Toggle music"
                  className="absolute right-4 top-4 z-[110] grid h-11 w-11 place-items-center rounded-full transition-transform duration-200 hover:-translate-y-0.5 active:scale-90 sm:right-6 sm:top-6"
                  style={{
                    background: "linear-gradient(135deg, rgb(155, 95, 200), rgb(106, 44, 145))",
                    color: "rgb(228, 211, 240)",
                    border: "1px solid rgba(106, 44, 145, 0.55)",
                    boxShadow: "rgba(106, 44, 145, 0.6) 0px 14px 28px -14px"
                  }}
                >
                  <span className="relative grid place-items-center">
                    {isPlaying ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-music2 h-5 w-5">
                        <circle cx="8" cy="18" r="4"></circle><path d="M12 18V2l7 4"></path>
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-music2 h-5 w-5">
                        <line x1="1" y1="1" x2="23" y2="23"></line>
                        <circle cx="8" cy="18" r="4"></circle><path d="M12 18V2l7 4"></path>
                      </svg>
                    )}
                    <span aria-hidden="true" className="absolute inset-[-8px] rounded-full" style={{ border: "1px solid rgba(228, 211, 240, 0.55)", transform: "scale(1.06328)" }}></span>
                  </span>
                                </button>



                <div className="absolute inset-x-0 bottom-0 z-[105] flex flex-col items-center px-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center">
                  <button
                    type="button" 
                    onClick={() => {
                      setHasStarted(true);
                      setIsPlayingIntroVideo(true);
                      if (audioRef.current && !isPlaying) {
                        audioRef.current.play().then(() => setIsPlaying(true)).catch((err) => console.log("Audio play failed:", err));
                      }
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-1.5 text-[1.05rem] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95" 
                    style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, color: "#FFFBFF", background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", boxShadow: "0 12px 24px -12px rgba(80,30,110,0.7)" }}
                  >
                    {lang === 'si' ? 'ආරාධනය විවෘත කරන්න' : 'Open Invitation'}
                                    </button>

                  <div className="flex items-center gap-0.5 rounded-full p-1 mt-6" role="group" aria-label="Invitation language" style={{ background: "rgba(253, 250, 255, 0.9)", border: "1px solid rgba(155, 95, 200, 0.45)", boxShadow: "0 10px 24px -12px rgba(80,30,110,0.5)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
                    <button onClick={() => setLang('si')} type="button" aria-pressed={lang === 'si'} className="rounded-full px-3 py-1 text-[0.78rem] font-semibold transition-colors" style={lang === 'si' ? { fontFamily: `${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", color: "#FFFBFF" } : { fontFamily: `${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, background: "transparent", color: "#6A2C91" }}>සිං</button>
                    <button onClick={() => setLang('en')} type="button" aria-pressed={lang === 'en'} className="rounded-full px-3 py-1 text-[0.78rem] font-semibold transition-colors" style={lang === 'en' ? { fontFamily: "'Montserrat', sans-serif", background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", color: "#FFFBFF" } : { fontFamily: "'Montserrat', sans-serif", background: "transparent", color: "#6A2C91" }}>EN</button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="website-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="website-shell relative z-20 w-full"
            style={{ background: "linear-gradient(180deg, #F5EEFA 0%, #EFE4F7 50%, #F5EEFA 100%)" }}
          >
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setLang(l => l === 'si' ? 'en' : 'si')}
              className="fixed top-6 left-6 z-50 bg-white/80 backdrop-blur-md px-4 py-3 rounded-full shadow-lg text-[#6A2C91] hover:bg-purple-50 transition-colors font-bold tracking-widest text-[11px]"
            >
              {lang === 'si' ? 'EN' : 'සිංහල'}
            </motion.button>
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={closeWebsite}
              className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg text-[#6A2C91] hover:bg-purple-50 transition-colors"
            >
              <div className="flex flex-col items-center">
                <div className="text-[11px] tracking-widest font-bold">{lang === 'si' ? 'වසා දමන්න' : 'Close'}</div>
              </div>
            </motion.button>

            <section id="hero" className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, #EBDDF6 0%, #E3D0F2 100%)" }}>
              {/* Lavender lotus artwork, shown whole; text is placed in its white panels with cqw units so it scales with the image */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative mx-auto w-full max-w-[520px] text-center"
                style={{ aspectRatio: "941 / 1672", backgroundImage: 'url("/new/Elegant%20Purple%20Lotus%20Wedding%20Portrait.png")', backgroundSize: "100% 100%", containerType: "inline-size" }}
              >
                {/* Top panel: welcome + title */}
                <div className="absolute flex flex-col items-center justify-center" style={{ left: "12%", right: "12%", top: "12.5%", height: "20%" }}>
                  <span className="block" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, color: "#9B5FC8", fontSize: "4cqw", letterSpacing: "0.12em" }}>
                    {lang === 'si' ? 'සාදර ඇරයුමයි' : "You're Invited"}
                  </span>
                  <h1 aria-label={lang === 'si' ? 'විවාහ මංගල්‍ය උත්සවය' : 'Wedding Ceremony'} className="mt-[3cqw]" style={{ fontSize: "9cqw", lineHeight: 1.08, color: "#6A2C91" }}>
                    {/* Sinhala uses the legacy Nimsara font: "jsjdy ux.,H / W;aijh" renders as විවාහ මංගල්‍ය / උත්සවය */}
                    {lang === 'si'
                      ? <span aria-hidden="true" className="font-nimsara whitespace-nowrap" style={{ fontSize: "10cqw", lineHeight: 1.25 }}>{"jsjdy ux.,H"}<br />{"W;aijh"}</span>
                      : <span aria-hidden="true" className="font-english-title tracking-wide">Wedding<br />Ceremony</span>}
                  </h1>
                </div>

                {/* Middle panel: bride (left of the rings) and groom (right) */}
                  <div className="absolute flex flex-col items-center justify-center text-center" style={{ left: "12%", top: "36.5%", height: "21.5%", width: "33%" }}>
                    <p className="whitespace-pre" style={{ fontFamily: "'Noto Sans Sinhala', sans-serif", color: "#4A3358", fontSize: "3.3cqw", lineHeight: 1.75 }}>
                      {lang === 'si' ? `චන්ද්‍රදාස
මහතා සහ මහත්මිය
යන දෙපළගේ
ආදරණීය දියණිය` : `Loving daughter of
Mr. & Mrs.
Chandradasa`}
                    </p>
                    <p className="mt-[2.5cqw]" aria-label={lang === 'si' ? INVITATION.couple.bride : 'Chathurika'}>
                      {lang === 'si'
                        ? <span aria-hidden="true" className="font-nimsara whitespace-nowrap" style={{ fontSize: "8.6cqw", lineHeight: 1.2, color: "#6A2C91" }}>{"p;=rsld"}</span>
                        : <span aria-hidden="true" className="font-english-title tracking-wide whitespace-nowrap" style={{ fontVariantLigatures: "none", fontSize: "8cqw", lineHeight: 1.2, color: "#6A2C91" }}>Chathurika</span>}
                    </p>
                  </div>
                  <div className="absolute flex flex-col items-center justify-center text-center" style={{ right: "12%", top: "36.5%", height: "21.5%", width: "33%" }}>
                    <p className="whitespace-pre" style={{ fontFamily: "'Noto Sans Sinhala', sans-serif", color: "#4A3358", fontSize: "3.3cqw", lineHeight: 1.75 }}>
                      {lang === 'si' ? `දිසානායක
මහතා සහ මහත්මිය
යන දෙපළගේ
ආදරණීය පුත්‍රයා` : `Loving son of
Mr. & Mrs.
Disanayaka`}
                    </p>
                    <p className="mt-[2.5cqw]" aria-label={lang === 'si' ? INVITATION.couple.groom : 'Sandun'}>
                      {lang === 'si'
                        ? <span aria-hidden="true" className="font-nimsara whitespace-nowrap" style={{ fontSize: "8.6cqw", lineHeight: 1.2, color: "#6A2C91" }}>{"iªka"}</span>
                        : <span aria-hidden="true" className="font-english-title tracking-wide whitespace-nowrap" style={{ fontVariantLigatures: "none", fontSize: "8cqw", lineHeight: 1.2, color: "#6A2C91" }}>Sandun</span>}
                    </p>
                  </div>
              </motion.div>
            </section>

            <section id="invitation" className="relative z-10 w-full px-6 py-14 sm:py-20" style={{ background: "linear-gradient(180deg, #E3D0F2 0%, #F5EEFA 40%, #F5EEFA 100%)" }}>
              <div className="relative mx-auto max-w-2xl text-center">
                {guest && (
                  <GuestInvite name={displayName(guest.name, guest.prefix)} lang={lang} className="mb-6" />
                )}
                <div className="mx-auto max-w-[34ch] rounded-[1.5rem] px-5 py-5" style={{ background: "rgba(252, 248, 255, 0.7)", border: "1px solid rgba(155, 95, 200, 0.3)" }}>
                  <p className="whitespace-pre-line text-[1.16rem] leading-[2] text-[#5B2A86]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontStyle: lang === 'en' ? "italic" : "normal", fontWeight: 600 }}>
                    {lang === 'si' ? `උතුම් ප්‍රාර්ථනා පොකුරු මල් හිත තියාන
පසන් හැඟුම් එක් කොට බිඟු යුවල
දෑගීලි බැදෙනා වසත් සම උයනට,
ආදරෙන් ආරාධනා` : `Holding bouquets of noble wishes in our hearts,
two bees uniting their joyful feelings,
to the spring-like garden where fingers entwine,
we invite you with love.`}
                  </p>
                </div>

                <p className="mx-auto mt-7 max-w-[30ch] text-[1.22rem] leading-[1.9] text-[#4A3358]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600 }}>
                  {lang === 'si' ? <>මෙම ආදරණීය විවාහ මංගල්‍ය උත්සවයට<br />ආදරයෙන් ආරාධනා කරමු</> : <>To this cherished wedding ceremony,<br />we lovingly invite you</>}
                </p>

                <div className="mt-8">
                  <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 600, color: "#6A2C91", fontSize: "clamp(1.3rem,3.4vw,1.8rem)", letterSpacing: "0.18em" }}>
                    2027
                  </div>
                  <div className="mx-auto mt-1.5 flex max-w-md items-center justify-center gap-4 sm:gap-6">
                    <span className="flex-1 py-1.5 text-center text-[#4A3358] font-bold" style={{ fontFamily: "'Noto Sans Sinhala', sans-serif", fontSize: "clamp(1.18rem,3.4vw,1.42rem)", borderTop: "1.5px solid rgba(106, 44, 145, 0.85)", borderBottom: "1.5px solid rgba(106, 44, 145, 0.85)" }}>
                      {lang === 'si' ? 'ජනවාරි' : 'January'}
                    </span>
                    <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, color: "#6A2C91", fontSize: "clamp(3rem,10vw,4.4rem)", lineHeight: 0.95 }}>
                      18
                    </span>
                    <span className="flex-1 py-1.5 text-center text-[#4A3358] font-bold" style={{ fontFamily: "'Noto Sans Sinhala', sans-serif", fontSize: "clamp(1.18rem,3.4vw,1.42rem)", borderTop: "1.5px solid rgba(106, 44, 145, 0.85)", borderBottom: "1.5px solid rgba(106, 44, 145, 0.85)" }}>
                      {lang === 'si' ? 'සඳුදා' : 'Monday'}
                    </span>
                  </div>
                  <div className="mt-2.5 text-[1.12rem] text-[#4A3358]" style={{ fontFamily: "'Noto Sans Sinhala', sans-serif" }}>
                    {lang === 'si' ? `${INVITATION.time.start.si} සිට ${INVITATION.time.end.si} දක්වා` : `From ${INVITATION.time.start.en} to ${INVITATION.time.end.en}`}
                  </div>
                  <p className="mt-1 text-[1.06rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>
                    {lang === 'si' ? `(පෝරුවේ චාරිත්‍ර ${INVITATION.time.poruwa.si} ට)` : `(Poruwa ceremony at ${INVITATION.time.poruwa.en})`}
                  </p>
                </div>

                <div className="mt-6 flex flex-col items-center gap-1.5">
                  <p className="flex items-center gap-2 font-bold text-[#6A2C91]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontSize: "clamp(1.3rem,3.8vw,1.55rem)" }}>
                    <MapPin className="h-5 w-5" /> {lang === 'si' ? INVITATION.venue.name : INVITATION.venue.nameEn}
                  </p>
                  <p className="max-w-[40ch] text-[1.12rem] leading-[1.85] text-[#4A3358]" style={{ fontFamily: "'Noto Sans Sinhala', sans-serif" }}>
                    {lang === 'si' ? INVITATION.venue.address : INVITATION.venue.addressEn}
                  </p>
                </div>
              </div>
            </section>

            <section className="relative w-full pt-12 md:pt-16 pb-16 flex flex-col items-center overflow-hidden border-t border-[#6A2C91]/10" style={{ background: "radial-gradient(90% 70% at 50% 60%, #FBF6FF 0%, #F3E8FA 60%, #EBDCF5 100%)" }}>
              <motion.div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[40%]" initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 0.13, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: "easeOut" }}>
                <LotusIcon size={520} petals={11} />
              </motion.div>
              <div className="relative mx-auto max-w-2xl text-center z-10 px-4 w-full">
                
                <h2 style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.6rem,4vw,2.3rem)" }}>
                  {lang === 'si' ? 'අපේ සුබ දවස උදා වීමට...' : 'Until our special day...'}
                </h2>
                
                <div aria-hidden="true" className="mt-3" style={{ width: "120px", aspectRatio: "2100 / 756", margin: "0 auto", background: "linear-gradient(180deg, #C9A3E6 0%, #9B5FC8 55%, #6A2C91 100%)", WebkitMaskImage: "url(/lotus-mandala/lotus-flourish.svg)", maskImage: "url(/lotus-mandala/lotus-flourish.svg)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskPosition: "center", maskPosition: "center" }}></div>
                
                <div className="mt-2 mb-8 w-full flex justify-center">
                  <CountdownTimer isDark={false} lang={lang} />
                </div>
                
                <p className="mt-8 text-[1.08rem] font-bold" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>
                  {lang === 'si' ? '2027 ජනවාරි 18 සඳුදා' : 'Monday, January 18, 2027'}
                </p>
              </div>
            </section>

            <section id="events" className="relative mx-auto w-full px-6 py-16 sm:px-7 sm:py-24">
              <div className="mb-10 text-center sm:mb-14">
                <h2 className="leading-tight" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.7rem,4.2vw,2.6rem)" }}>
                  {lang === 'si' ? 'උත්සව පිළිවෙල' : 'Timeline'}
                </h2>
                <div aria-hidden="true" className="mt-3" style={{ width: "120px", aspectRatio: "2100 / 756", margin: "0 auto", background: "linear-gradient(180deg, #C9A3E6 0%, #9B5FC8 55%, #6A2C91 100%)", WebkitMaskImage: "url(/lotus-mandala/lotus-flourish.svg)", maskImage: "url(/lotus-mandala/lotus-flourish.svg)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskPosition: "center", maskPosition: "center" }}></div>
              </div>
              
              <div className="relative mx-auto max-w-3xl z-10 flex flex-col gap-12 sm:gap-16">
                <span aria-hidden="true" className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2" style={{ background: "linear-gradient(180deg, rgba(155, 95, 200, 0) 0%, rgba(155, 95, 200, 0.6) 15%, rgba(155, 95, 200, 0.6) 85%, rgba(155, 95, 200, 0) 100%)" }}></span>
                {/* Welcome */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="relative grid grid-cols-2 items-center gap-4 sm:gap-10">
                  <span aria-hidden="true" className="absolute left-1/2 top-1/2 z-[2] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "linear-gradient(135deg, #C9A3E6, #6A2C91)", boxShadow: "0 0 0 5px rgba(201, 163, 230, 0.35)" }}></span>
                  <div className="col-start-2 text-left pl-2 sm:pl-4">
                    <span className="inline-block rounded-full px-3 py-1 text-[0.95rem] font-semibold" style={{ fontFamily: "'Montserrat', sans-serif", background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", color: "#FFFBFF" }}>
                      {lang === 'si' ? INVITATION.time.start.si : INVITATION.time.start.en}
                    </span>
                    <h3 className="mt-2" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.3rem,4.2vw,1.75rem)", lineHeight: 1.3 }}>
                      {lang === 'si' ? 'අමුත්තන් පිළිගැනීම' : 'Welcoming Guests'}
                    </h3>
                    <p className="mt-1 text-[1.06rem] leading-[1.7]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>
                      {lang === 'si' ? 'ඔබ සැම සාදරයෙන් පිළිගනිමු' : 'A warm welcome to all our guests'}
                    </p>
                  </div>
                </motion.div>
                {/* Poruwa ceremony */}
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8 }} className="relative grid grid-cols-2 items-center gap-4 sm:gap-10">
                  <span aria-hidden="true" className="absolute left-1/2 top-1/2 z-[2] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "linear-gradient(135deg, #C9A3E6, #6A2C91)", boxShadow: "0 0 0 5px rgba(201, 163, 230, 0.35)" }}></span>
                  <div className="col-start-1 text-right pr-2 sm:pr-4">
                    <span className="inline-block rounded-full px-3 py-1 text-[0.95rem] font-semibold" style={{ fontFamily: "'Montserrat', sans-serif", background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", color: "#FFFBFF" }}>
                      {lang === 'si' ? INVITATION.time.poruwa.si : INVITATION.time.poruwa.en}
                    </span>
                    <h3 className="mt-2" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.3rem,4.2vw,1.75rem)", lineHeight: 1.3 }}>
                      {lang === 'si' ? 'පෝරුවේ චාරිත්‍ර' : 'Poruwa Ceremony'}
                    </h3>
                    <p className="mt-1 text-[1.06rem] leading-[1.7]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>
                      {lang === 'si' ? 'සුබ මොහොතින් පෝරුවට පිවිසීම' : 'The couple ascends the poruwa at the auspicious time'}
                    </p>
                  </div>
                </motion.div>
              </div>
            </section>

            <section id="venue" className="mx-auto max-w-5xl px-6 py-9 sm:px-7 sm:py-12 relative z-10 w-full">
              <div className="mb-10 text-center sm:mb-14">
                <h2 className="leading-tight" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.7rem,4.2vw,2.6rem)" }}>{lang === 'si' ? 'උත්සව ස්ථානය' : 'Venue Location'}</h2>
                <div aria-hidden="true" className="mt-3" style={{ width: "120px", aspectRatio: "2100 / 756", margin: "0 auto", background: "linear-gradient(180deg, #C9A3E6 0%, #9B5FC8 55%, #6A2C91 100%)", WebkitMaskImage: "url(/lotus-mandala/lotus-flourish.svg)", maskImage: "url(/lotus-mandala/lotus-flourish.svg)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskPosition: "center", maskPosition: "center" }}></div>
              </div>
              <div className="flex flex-col gap-12 sm:gap-16">
                <div className="grid items-stretch gap-5 sm:gap-8 md:grid-cols-[0.85fr_1.15fr]">
                  <div className="flex flex-col justify-center">
                    <div className="flex flex-col items-center gap-3 px-8 py-9 text-center" style={{ background: "#FCF8FF", border: "1px solid rgba(155, 95, 200, 0.35)", borderRadius: "26px 26px 18px 18px", boxShadow: "0 16px 36px -26px rgba(80,30,110,0.45)" }}>
                      <span className="mb-1 grid h-16 w-16 place-items-center rounded-full" style={{ background: "linear-gradient(150deg, #C9A3E6, #9B5FC8 55%, #6A2C91)", boxShadow: "0 10px 20px -10px rgba(80,30,110,0.7)" }}>
                        <MapPin className="h-7 w-7 text-[#FFFBFF]" />
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "1.35rem", lineHeight: 1.35 }}>{lang === 'si' ? INVITATION.venue.name : INVITATION.venue.nameEn}</h3>
                        <p className="text-[1.08rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>{lang === 'si' ? INVITATION.venue.address : INVITATION.venue.addressEn}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="relative min-h-[300px] flex-1 overflow-hidden" style={{ borderRadius: "18px", border: "1px solid rgba(155, 95, 200, 0.4)", boxShadow: "0 28px 56px -34px rgba(80,30,110,0.5)" }}>
                      <iframe title="Map of the venue" src={`https://maps.google.com/maps?q=${encodeURIComponent(INVITATION.venue.mapQuery)}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" style={{ filter: "grayscale(0.2) saturate(0.9)" }}></iframe>
                    </div>
                    <a href={INVITATION.venue.googleMapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 self-center rounded-full px-7 py-3 text-[1.08rem] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", color: "#FFFBFF", boxShadow: "0 14px 26px -14px rgba(80,30,110,0.7)" }}>
                      <MapPin className="h-4 w-4" /> {lang === 'si' ? 'සිතියමෙන් බලන්න' : 'View on Map'}
                    </a>
                  </div>
                </div>
              </div>
            </section>


            <section id="rsvp" className="relative z-10 w-full overflow-hidden px-5 pb-16 pt-12 sm:px-7 sm:pb-24 sm:pt-16" style={{ background: "radial-gradient(80% 60% at 50% 35%, #FBF6FF 0%, #F1E5F9 60%, #E8D8F4 100%)" }}>
              {/* corner lotus ornaments */}
              <LotusIcon size={150} petals={9} className="pointer-events-none absolute -left-10 top-10 rotate-[18deg] opacity-[0.16]" />
              <LotusIcon size={170} petals={9} className="pointer-events-none absolute -right-12 bottom-8 -rotate-[20deg] opacity-[0.16]" />

              <div className="relative mx-auto max-w-lg text-center">
                <h2 style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.7rem,4.6vw,2.4rem)" }}>{lang === 'si' ? 'පැමිණීම දන්වන්න' : 'RSVP'}</h2>
                <div aria-hidden="true" className="mt-3" style={{ width: "120px", aspectRatio: "2100 / 756", margin: "0 auto", background: "linear-gradient(180deg, #C9A3E6 0%, #9B5FC8 55%, #6A2C91 100%)", WebkitMaskImage: "url(/lotus-mandala/lotus-flourish.svg)", maskImage: "url(/lotus-mandala/lotus-flourish.svg)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskPosition: "center", maskPosition: "center" }}></div>
                <p className="mx-auto mt-4 max-w-[44ch] text-[1.12rem] leading-[1.85]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>
                  {lang === 'si' ? 'ඔබගේ පැමිණීම අපට මහත් සතුටකි.' : 'Your presence is our greatest joy.'}
                </p>

                {/* invitation card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="relative mt-14"
                >
                  {/* medallion on the arch */}
                  <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2 -translate-y-1/2">
                    <div className="grid h-[76px] w-[76px] place-items-center rounded-full" style={{ background: "radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F3E8FA 70%)", boxShadow: "0 0 0 5px #FCF8FF, 0 0 0 6px rgba(155, 95, 200, 0.4), 0 14px 26px -12px rgba(80,30,110,0.55)" }}>
                      <LotusIcon size={62} petals={7} />
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[28px] px-6 pb-9 pt-16 sm:px-10 sm:pt-20" style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #FCF8FF 60%, #F7EFFC 100%)", border: "1px solid rgba(155, 95, 200, 0.4)", boxShadow: "0 34px 70px -42px rgba(80,30,110,0.6), inset 0 0 0 8px rgba(252, 248, 255, 0.95), inset 0 0 0 9px rgba(155, 95, 200, 0.22)" }}>
                    <AnimatePresence mode="wait" initial={false}>
                      {rsvpStatus === "success" ? (
                        <motion.div key="done" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="flex flex-col items-center py-6 text-center">
                          <motion.div initial={{ scale: 0.3, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 120, damping: 10 }}>
                            <LotusIcon size={130} petals={9} />
                          </motion.div>
                          <p className="mt-4" style={{ fontFamily: `'Noto Serif Sinhala', 'Abhaya Libre', serif`, fontWeight: 600, color: "#6A2C91", fontSize: "clamp(1.4rem,5vw,1.8rem)" }}>
                            {lang === 'si' ? 'බොහොම ස්තුතියි!' : 'Thank you!'}
                          </p>
                          <p className="mt-2 max-w-[30ch] text-[1.1rem] leading-[1.8]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#7E6A8C" }}>
                            {lang === 'si' ? 'ඔබගේ පිළිතුර අප වෙත ලැබුණා.' : 'We have received your reply.'}
                          </p>
                          <button type="button" onClick={() => setRsvpStatus("idle")} className="mt-6 text-[1rem] underline underline-offset-4" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#9B5FC8" }}>
                            {lang === 'si' ? 'තවත් පිළිතුරක් යවන්න' : 'Send another reply'}
                          </button>
                        </motion.div>
                      ) : (
                        <motion.form key="form" onSubmit={handleRsvpSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="text-left">
                          <p className="mb-7 text-center text-[1.15rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, color: "#6A2C91" }}>
                            {lang === 'si' ? 'ඔබගේ පැමිණීම තහවුරු කරන්න' : 'Please confirm your attendance'}
                          </p>

                          {/* name: underline field */}
                          <label htmlFor="lm-name" className="block text-[1.05rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, color: "#9B5FC8" }}>{lang === 'si' ? 'සම්පූර්ණ නම' : 'Full Name'}</label>
                          <div className="group relative mt-1">
                            <input
                              id="lm-name"
                              type="text"
                              required
                              placeholder={lang === "si" ? "ඔබගේ නම ලියන්න" : "Write your name"}
                              className="peer w-full border-0 border-b bg-transparent px-1 pb-2.5 pt-2 text-[1.15rem] focus:outline-none"
                              style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, borderColor: "rgba(155, 95, 200, 0.45)", color: "#4A3358" }}
                              value={rsvpForm.name}
                              onChange={(e) => {
                                setRsvpStatus("idle");
                                setRsvpForm((prev) => ({ ...prev, name: e.target.value }));
                              }}
                            />
                            <span aria-hidden="true" className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 transition-all duration-500 peer-focus:w-full" style={{ background: "linear-gradient(90deg, #C9A3E6, #6A2C91, #C9A3E6)" }}></span>
                          </div>

                          {/* attendance choice cards */}
                          <p className="mb-3 mt-8 text-[1.05rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, color: "#9B5FC8" }}>{lang === 'si' ? 'සහභාගි වෙනවාද?' : 'Are you attending?'}</p>
                          <div className="grid grid-cols-2 gap-3">
                            {[
                              { val: "yes", on: rsvpForm.guests !== "0", label: lang === 'si' ? 'සතුටින් සහභාගි වෙමි' : 'Joyfully Attending', petals: 7, set: () => setRsvpForm((prev) => ({ ...prev, guests: prev.guests === "0" ? "1" : prev.guests })) },
                              { val: "no", on: rsvpForm.guests === "0", label: lang === 'si' ? 'සහභාගි විය නොහැක' : 'Unable to Attend', petals: 3, set: () => setRsvpForm((prev) => ({ ...prev, guests: "0" })) },
                            ].map((opt) => (
                              <motion.button
                                key={opt.val}
                                type="button"
                                whileTap={{ scale: 0.96 }}
                                onClick={() => { setRsvpStatus("idle"); opt.set(); }}
                                aria-pressed={opt.on}
                                className="relative flex flex-col items-center gap-1.5 overflow-hidden rounded-[22px] px-3 pb-4 pt-3 text-center"
                                style={{ border: opt.on ? "1px solid transparent" : "1px solid rgba(155, 95, 200, 0.35)", background: opt.on ? "transparent" : "rgba(255, 255, 255, 0.7)", color: opt.on ? "#FFFBFF" : "#6A2C91" }}
                              >
                                {opt.on && (
                                  <motion.span layoutId="rsvp-choice" className="absolute inset-0 -z-0 rounded-[22px]" style={{ background: "linear-gradient(150deg, #B57EDC 0%, #9B5FC8 45%, #6A2C91 100%)", boxShadow: "0 14px 26px -14px rgba(80,30,110,0.7)" }} transition={{ type: "spring", stiffness: 260, damping: 26 }} />
                                )}
                                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full" style={{ background: opt.on ? "rgba(255, 255, 255, 0.95)" : "rgba(228, 211, 240, 0.6)" }}>
                                  <LotusIcon size={opt.val === "yes" ? 40 : 34} petals={opt.petals} />
                                </span>
                                <span className="relative z-10 text-[1rem] leading-snug" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600 }}>{opt.label}</span>
                              </motion.button>
                            ))}
                          </div>

                          {/* guest counter, only when attending */}
                          <AnimatePresence initial={false}>
                            {rsvpForm.guests !== "0" && (
                              <motion.div key="count" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                                <div className="mt-6 flex items-center justify-between gap-3 rounded-[18px] px-4 py-3" style={{ background: "rgba(228, 211, 240, 0.4)", border: "1px dashed rgba(155, 95, 200, 0.45)" }}>
                                  <span className="text-[1.05rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 600, color: "#6A2C91" }}>{lang === 'si' ? 'පැමිණෙන ගණන' : 'Number of guests'}</span>
                                  <div className="flex items-center gap-3">
                                    {[-1, 1].map((d) => (
                                      <button
                                        key={d}
                                        type="button"
                                        aria-label={d < 0 ? 'decrease' : 'increase'}
                                        onClick={() => setRsvpForm((prev) => ({ ...prev, guests: String(Math.min(10, Math.max(1, Number(prev.guests) + d))) }))}
                                        className={`grid h-9 w-9 place-items-center rounded-full text-xl leading-none transition-transform active:scale-90 ${d < 0 ? 'order-1' : 'order-3'}`}
                                        style={{ background: "#FFFFFF", color: "#6A2C91", border: "1px solid rgba(155, 95, 200, 0.45)" }}
                                      >
                                        {d < 0 ? '−' : '+'}
                                      </button>
                                    ))}
                                    <span className="order-2 w-8 text-center tabular-nums" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.7rem", color: "#6A2C91" }}>{rsvpForm.guests}</span>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {rsvpStatus === "error" && (
                            <p className="mt-5 text-center text-[1rem] font-semibold text-[#B4235A]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif` }}>
                              {lang === "si" ? "කරුණාකර ඔබගේ නම ඇතුළත් කර නැවත උත්සාහ කරන්න." : "Please enter your name and try again."}
                            </p>
                          )}

                          <button type="submit" disabled={rsvpStatus === "sending"} className="group relative mt-8 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full py-4 text-[1.16rem] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, background: "linear-gradient(135deg, #9B5FC8, #6A2C91)", color: "#FFFBFF", boxShadow: "0 16px 30px -12px rgba(80,30,110,0.6)" }}>
                            <span aria-hidden="true" className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/25 transition-all duration-700 group-hover:left-[110%]"></span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"></path><path d="m21.854 2.147-10.94 10.939"></path></svg>
                            {rsvpStatus === "sending" ? (lang === "si" ? "යවමින්..." : "Sending...") : (lang === "si" ? "පිළිතුර යවන්න" : "Send RSVP")}
                          </button>
                        </motion.form>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            </section>

            <section id="contact" className="relative z-10 w-full px-6 pt-14 text-center sm:pt-20 bg-[#F5EEFA]">
              <h2 style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91", fontSize: "clamp(1.5rem,4.2vw,2.1rem)" }}>
                {lang === 'si' ? 'විමසීම් සඳහා' : 'For Inquiries'}
              </h2>
              <div className="mx-auto mt-6 grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
                {INVITATION.contacts.map((contact) => (
                  <a key={contact.tel} href={`tel:${contact.tel}`} className="flex flex-col items-center gap-1 rounded-[1.25rem] px-5 py-5 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95" style={{ background: "#FCF8FF", border: "1px solid rgba(155, 95, 200, 0.35)", boxShadow: "0 16px 36px -26px rgba(80,30,110,0.45)" }}>
                    <span className="text-[1.15rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontWeight: 700, color: "#6A2C91" }}>{lang === 'si' ? contact.si : contact.en}</span>
                    <span className="flex items-center gap-2 whitespace-nowrap text-[1rem] text-[#4A3358]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      <Phone aria-hidden="true" className="h-4 w-4 text-[#9B5FC8]" /> {contact.phone}
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section id="thank-you" className="relative z-10 w-full overflow-hidden px-6 py-16 sm:px-7 sm:py-24 bg-[#F5EEFA]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 60% at 50% 50%, rgba(252, 248, 255, 0.92) 0%, rgba(252, 248, 255, 0.7) 55%, rgba(245, 238, 250, 0.35) 100%)" }}></div>
              <div className="relative mx-auto max-w-xl text-center">
                <h2 aria-label={lang === 'si' ? 'ස්තුතියි' : undefined} style={{ fontSize: "clamp(2rem,7vw,3rem)", lineHeight: 1.3, color: "#6A2C91" }}>
                  {/* Sinhala uses the legacy Nimsara font: "ia;=;shs" renders as ස්තුතියි */}
                  {lang === 'si'
                    ? <span aria-hidden="true" className="font-nimsara" style={{ fontSize: "1.3em" }}>{"ia;=;shs"}</span>
                    : <span className="font-english-title tracking-wide" style={{ fontVariantLigatures: "none" }}>Thank You</span>}
                </h2>
                <div aria-hidden="true" className="mt-3" style={{ width: "120px", aspectRatio: "2100 / 756", margin: "0 auto", background: "linear-gradient(180deg, #C9A3E6 0%, #9B5FC8 55%, #6A2C91 100%)", WebkitMaskImage: "url(/lotus-mandala/lotus-flourish.svg)", maskImage: "url(/lotus-mandala/lotus-flourish.svg)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskPosition: "center", maskPosition: "center" }}></div>
                <p className="mx-auto mt-6 max-w-[42ch] text-[1.14rem] leading-[1.9] text-[#4A3358]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif` }}>
                  {lang === 'si' ? 'අපගේ ජීවිතයේ සුන්දරම දිනය ඔබගේ පැමිණීමෙන් සහ ආශිර්වාදයෙන් තවත් අර්ථවත් වනු ඇත. ඔබගේ ආදරයට සහ සුබ පැතුම්වලට අපගේ හෘදයාංගම ස්තුතිය.' : 'Your presence and blessings will make the most beautiful day of our lives even more meaningful. Our heartfelt thanks for your love and good wishes.'}
                </p>
                <p className="mt-5" aria-label={lang === 'si' ? 'චතුරිකා සහ සඳුන්' : undefined}>
                  {/* "p;=rsld iy iªka" renders as චතුරිකා සහ සඳුන් in Nimsara */}
                  {lang === 'si'
                    ? <span aria-hidden="true" className="font-nimsara" style={{ color: "#6A2C91", fontSize: "clamp(1.9rem,5.6vw,2.6rem)", lineHeight: 1.3 }}>{"p;=rsld iy iªka"}</span>
                    : <span className="font-english-title tracking-wide" style={{ fontVariantLigatures: "none", color: "#6A2C91", fontSize: "clamp(1.4rem,4.2vw,2rem)", lineHeight: 1.15 }}>Chathurika &amp; Sandun</span>}
                </p>
              </div>
            </section>

            <section id="footer" className="relative w-full overflow-hidden" style={{ background: "linear-gradient(180deg, #5B2A86 0%, #4A1F6E 55%, #3A1757 100%)", color: "#F7EEFC" }}>
              {/* scalloped lotus-petal edge */}
              <svg aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none" className="block h-[34px] w-full sm:h-[48px]" style={{ background: "#F5EEFA" }}>
                <path d="M0 60 L0 30 Q50 0 100 30 Q150 0 200 30 Q250 0 300 30 Q350 0 400 30 Q450 0 500 30 Q550 0 600 30 Q650 0 700 30 Q750 0 800 30 Q850 0 900 30 Q950 0 1000 30 Q1050 0 1100 30 Q1150 0 1200 30 L1200 60 Z" fill="#5B2A86" />
              </svg>

              {/* faint blooming lotus behind the content */}
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]">
                <LotusIcon size={460} petals={11} />
              </div>

              <div className="relative z-10 mx-auto max-w-xl px-6 pb-10 pt-8 text-center sm:pb-14">
                <LotusIcon size={64} petals={7} className="mx-auto drop-shadow-[0_6px_14px_rgba(0,0,0,0.25)]" />

                <p className="mt-5 text-[1.08rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, color: "#D9C6E8", letterSpacing: "0.08em" }}>
                  {lang === 'si' ? 'විවාහ මංගල්‍ය උත්සවය' : 'Wedding Ceremony'}
                </p>

                <h2 className="mt-3 flex items-center justify-center gap-3 sm:gap-5" style={{ fontSize: "clamp(2rem,8vw,3.2rem)", lineHeight: 1.25, color: "#FFFBFF" }}>
                  <span className={lang === 'si' ? "font-hero-sinhala" : "font-english-title"}>{lang === 'si' ? INVITATION.couple.bride : 'Chathurika'}</span>
                  <span aria-hidden="true" className="font-english-title italic" style={{ color: "#C9A3E6", fontSize: "0.7em" }}>&amp;</span>
                  <span className={lang === 'si' ? "font-hero-sinhala" : "font-english-title"}>{lang === 'si' ? INVITATION.couple.groom : 'Sandun'}</span>
                </h2>

                {/* date: day | month | year between hairlines */}
                <div className="mx-auto mt-7 flex max-w-sm items-center justify-center gap-4">
                  <span className="flex-1 border-y py-1.5 text-[1.08rem]" style={{ borderColor: "rgba(228, 211, 240, 0.45)", color: "#E4D3F0" }}>{lang === 'si' ? 'සඳුදා' : 'Monday'}</span>
                  <span className="flex flex-col items-center leading-none">
                    <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 600, fontSize: "clamp(2.8rem,11vw,3.8rem)", color: "#FFFBFF" }}>18</span>
                    <span className="mt-1 text-[0.95rem] tracking-[0.3em]" style={{ color: "#C9A3E6" }}>2027</span>
                  </span>
                  <span className="flex-1 border-y py-1.5 text-[1.08rem]" style={{ borderColor: "rgba(228, 211, 240, 0.45)", color: "#E4D3F0" }}>{lang === 'si' ? 'ජනවාරි' : 'January'}</span>
                </div>

                <p className="mt-6 flex items-center justify-center gap-2 text-[1.08rem]" style={{ color: "#D9C6E8" }}>
                  <MapPin className="h-4 w-4 shrink-0" style={{ color: "#C9A3E6" }} />
                  <span>{lang === 'si' ? `${INVITATION.venue.name} · ${INVITATION.venue.address}` : `${INVITATION.venue.nameEn} · ${INVITATION.venue.addressEn}`}</span>
                </p>

                <div aria-hidden="true" className="mx-auto mt-8" style={{ width: "150px", height: "54px", background: "linear-gradient(180deg, #E4D3F0, #B57EDC)", WebkitMaskImage: "url(/lotus-mandala/lotus-flourish.svg)", maskImage: "url(/lotus-mandala/lotus-flourish.svg)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskPosition: "center", maskPosition: "center", opacity: 0.9 }}></div>

                <p className="mt-4 text-[1.12rem]" style={{ fontFamily: `'Noto Sans Sinhala', ${lang === 'en' ? "'Cormorant Garamond'" : "'Abhaya Libre'"}, serif`, fontStyle: lang === 'en' ? "italic" : "normal", color: "#E4D3F0" }}>
                  {lang === 'si' ? 'ඔබගේ ආශීර්වාදය අපට මහත් ශක්තියකි' : 'Your blessings mean the world to us'}
                </p>

                <div className="mt-12 opacity-70 transition-opacity hover:opacity-100">
                    <p className="text-[#B57EDC] text-[0.7rem] sm:text-sm font-sans tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                      Want a beautiful wedding website like this? Create yours with <a target="_blank" rel="noreferrer" className="text-white hover:text-[#B57EDC] underline transition-colors" href="https://wa.me/94707819074">invitemint</a>
                    </p>
                  </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      <audio ref={audioRef} src={backgroundMusic} loop />

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[60] bg-white text-[#9B5FC8] p-3 rounded-full shadow-lg hover:bg-[#9B5FC8]/10 transition-colors"
      >
        <div className="flex flex-col items-center">
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </div>
      </motion.button>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .dl-manel-bold,
            .dl-manel-bold * {
              font-family: 'Abhaya Libre', Arial, sans-serif !important;
            }

            span.font-sinhala-name {
              font-family: 'nimsara' !important;
            }

            input,
            textarea,
            button {
              font-family: 'Abhaya Libre', Arial, sans-serif !important;
            }

            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }

            .animate-spin-slow {
              animation: spin-slow linear infinite;
            }

            ::-webkit-scrollbar {
              width: 8px;
            }

            ::-webkit-scrollbar-track {
              background: #ccbaa233;
            }

            ::-webkit-scrollbar-thumb {
              background: #9B5FC866;
              border-radius: 10px;
            }
          `,
        }}
      />
    </main>
  );
}
