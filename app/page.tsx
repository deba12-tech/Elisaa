"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { brand } from "./config";
import { menu, highlights, testimonials, faqs } from "./content";

/* ─────────────────────────────────────────────────────────────
   SHARED ANIMATION HELPERS
───────────────────────────────────────────────────────────── */
const EASE = "easeOut" as const;

/** Scroll-triggered fade-up for any element */
function FU({
  children, delay = 0, style = {}, className = "",
}: {
  children: React.ReactNode; delay?: number; style?: React.CSSProperties; className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1, delay, ease: EASE }}
      style={style} className={className}
    >
      {children}
    </motion.div>
  );
}

/** Scroll-triggered fade-in */
function FI({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: "easeOut" }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   REELS DATA — real downloaded videos with HIGH quality posters
───────────────────────────────────────────────────────────── */
const reels = [
  { src: "/videos/fullvideo-1.mp4",  poster: "/photos/post-1.jpg",  caption: "The world on your table." },
  { src: "/videos/fullvideo-5.mp4",  poster: "/photos/post-2.jpg",  caption: "The Dreamiest Cafe in Siliguri." },
  { src: "/videos/fullvideo-6.mp4",  poster: "/photos/post-6.jpg",  caption: "Every sushi roll begins long before it reaches your table." },
  { src: "/videos/fullvideo-7.mp4",  poster: "/photos/post-7.jpg",  caption: "The Prettiest Dining in Siliguri." },
  { src: "/videos/fullvideo-9.mp4",  poster: "/photos/post-9.jpg",  caption: "Some things are best made by hand." },
  { src: "/videos/fullvideo-10.mp4", poster: "/photos/post-10.jpg", caption: "A bowl as comforting as it is unforgettable." },
];

/* Gallery — use the big 150KB+ post images */
const galleryImages = [
  "/photos/post-2.jpg",
  "/photos/post-4-img-3.jpg",
  "/photos/post-4-img-2.jpg",
  "/photos/post-11.jpg",
  "/photos/post-10.jpg",
  "/photos/post-6.jpg",
  "/photos/post-4-img-1.jpg",
  "/photos/post-8.jpg",
  "/photos/post-12.jpg",
];

/* ─────────────────────────────────────────────────────────────
   HOOK
───────────────────────────────────────────────────────────── */
function useScrolled(px = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > px);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [px]);
  return scrolled;
}

/* ─────────────────────────────────────────────────────────────
   NAVBAR
───────────────────────────────────────────────────────────── */
function Navbar() {
  const scrolled = useScrolled(80);
  const [open, setOpen] = useState(false);
  const links: [string, string][] = [
    ["Experience", "#experience"],
    ["Menu",       "#menu"],
    ["Gallery",    "#gallery"],
    ["Reels",      "#reels"],
    ["Visit Us",   "#contact"],
  ];

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: scrolled ? "0.85rem 2rem" : "1.5rem 2rem",
          background: scrolled ? "rgba(8,8,7,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,169,110,0.1)" : "none",
          transition: "padding 0.4s ease, background 0.4s ease",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}
      >
        <a href="#hero" style={{
          fontFamily: "var(--font-display)", fontSize: "1.5rem",
          fontWeight: 300, letterSpacing: "0.4em",
          color: "var(--cream)", textDecoration: "none",
        }}>ELISAA</a>

        <nav style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="nav-desktop">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
          <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer"
            className="btn-primary" style={{ padding: "0.65rem 1.5rem", fontSize: "0.68rem" }}
            id="nav-reserve-btn">Reserve</a>
        </nav>

        <button onClick={() => setOpen(!open)} className="nav-ham"
          aria-label="Menu" id="mobile-menu-btn"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: "5px" }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: "22px", height: "1px", background: "var(--gold)",
              transition: "all 0.3s",
              transform: open && i === 0 ? "rotate(45deg) translate(4px,4px)"
                       : open && i === 2 ? "rotate(-45deg) translate(4px,-4px)"
                       : open && i === 1 ? "scaleX(0)" : "none",
            }}/>
          ))}
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div key="drawer"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{
              position: "fixed", inset: 0, zIndex: 99,
              background: "rgba(8,8,7,0.97)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: "2.5rem",
            }}>
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} style={{
                fontFamily: "var(--font-display)", fontSize: "2.5rem",
                fontWeight: 300, letterSpacing: "0.06em",
                color: "var(--cream)", textDecoration: "none",
              }}>{label}</a>
            ))}
            <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer"
              className="btn-primary" style={{ marginTop: "1rem" }} onClick={() => setOpen(false)}>
              Reserve a Table
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-ham { display: none !important; }
        .nav-desktop { display: flex !important; }
        @media (max-width: 800px) {
          .nav-ham { display: flex !important; }
          .nav-desktop { display: none !important; }
        }
      `}</style>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────
   HERO — real video background, cinematic quality
───────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{
      position: "relative", height: "100svh", minHeight: "640px",
      display: "flex", alignItems: "center", justifyContent: "center",
      overflow: "hidden",
    }}>
      {/* Looping video background — real ELISAA footage */}
      <video autoPlay muted loop playsInline
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover", zIndex: 0,
        }}
        poster="/photos/post-2.jpg"
      >
        <source src="/videos/fullvideo-10.mp4" type="video/mp4"/>
        <source src="/videos/fullvideo-5.mp4" type="video/mp4"/>
      </video>

      {/* Dark gradient overlay */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(180deg, rgba(8,8,7,0.4) 0%, rgba(8,8,7,0.15) 40%, rgba(8,8,7,0.85) 100%)",
      }}/>

      {/* Text content */}
      <div style={{
        position: "relative", zIndex: 2,
        textAlign: "center", padding: "0 1.5rem", maxWidth: "920px", width: "100%",
      }}>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
          className="caption" style={{ marginBottom: "1.6rem" }}>
          Siliguri · All Day Dining
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.1, ease: EASE }}
          className="display"
          style={{
            fontSize: "clamp(4.5rem, 14vw, 11rem)",
            color: "var(--cream)", marginBottom: "1.4rem",
            letterSpacing: "0.28em",
          }}>
          ELISAA
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 1, ease: EASE }}
          className="display-italic"
          style={{
            fontSize: "clamp(1.1rem, 3vw, 1.7rem)",
            color: "rgba(245,240,232,0.72)",
            marginBottom: "3.2rem", lineHeight: 1.5,
          }}>
          From Tokyo to Tuscany. From slow mornings to elegant evenings.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 1, ease: EASE }}
          style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer"
            className="btn-primary" id="hero-reserve-btn">Reserve a Table</a>
          <a href="#menu" className="btn-outline" id="hero-menu-btn">Our Menu</a>
        </motion.div>
      </div>

      {/* Scroll line */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        style={{
          position: "absolute", bottom: "2.5rem", left: "50%",
          transform: "translateX(-50%)", zIndex: 2,
        }}>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{ width: "1px", height: "54px", background: "linear-gradient(to bottom, rgba(201,169,110,0.8), transparent)" }}/>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   INTRO STRIP
───────────────────────────────────────────────────────────── */
function IntroStrip() {
  return (
    <div style={{
      background: "var(--gold)", padding: "1rem 2rem",
      display: "flex", alignItems: "center", justifyContent: "center",
      gap: "2.5rem", flexWrap: "wrap",
    }}>
      <span style={{
        fontFamily: "var(--font-body)", fontSize: "0.72rem",
        letterSpacing: "0.2em", textTransform: "uppercase",
        color: "var(--bg)", fontWeight: 500,
      }}>Open Every Day · Breakfast Through Dinner</span>
      <a href={brand.phoneLink} id="strip-phone" style={{
        fontFamily: "var(--font-display)", fontSize: "1.15rem",
        color: "var(--bg)", textDecoration: "none", fontWeight: 500,
      }}>{brand.phone}</a>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   EXPERIENCE SECTION
───────────────────────────────────────────────────────────── */
function Experience() {
  return (
    <section id="experience" style={{ background: "var(--bg)", padding: "8rem 1.5rem" }}>
      <div className="container">
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>The Experience</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "0.4rem" }}>A world of flavours,</h2></FU>
        <FU delay={0.1}><h2 className="display-italic" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--gold)", marginBottom: "2rem" }}>under one beautiful roof.</h2></FU>
        <FU delay={0.2}>
          <p style={{ textAlign: "center", color: "var(--cream-dim)", maxWidth: "560px", margin: "0 auto 5rem", fontSize: "1.05rem", lineHeight: 1.85 }}>
            ELISAA is an all-day dining restaurant in Siliguri where every meal
            feels like a discovery. Come for morning coffee. Stay for sushi.
            Come back for dinner with someone you love.
          </p>
        </FU>

        {/* 2×2 grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", border: "1px solid rgba(201,169,110,0.12)" }}>
          {highlights.map((h, i) => (
            <FU key={h.title} delay={i * 0.1} style={{
              padding: "3rem 2.5rem",
              borderRight: i % 2 === 0 ? "1px solid rgba(201,169,110,0.12)" : "none",
              borderBottom: i < 2 ? "1px solid rgba(201,169,110,0.12)" : "none",
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "1.2rem" }}>{h.icon}</div>
              <h3 className="display" style={{ fontSize: "1.25rem", color: "var(--cream)", marginBottom: "0.8rem" }}>{h.title}</h3>
              <p style={{ color: "var(--text-dim)", fontSize: "0.9rem", lineHeight: 1.8 }}>{h.description}</p>
            </FU>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FULL-BLEED QUOTE BREAK
───────────────────────────────────────────────────────────── */
function PhotoBreak() {
  return (
    <FI style={{ position: "relative", height: "58vh", minHeight: "340px", overflow: "hidden" }}>
      <Image src="/photos/post-11.jpg" alt="ELISAA" fill
        style={{ objectFit: "cover" }} sizes="100vw" quality={95}/>
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(8,8,7,0.3), rgba(8,8,7,0.65))",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <FU delay={0.15} style={{ textAlign: "center", padding: "0 2rem" }}>
          <p className="display-italic" style={{ fontSize: "clamp(1.7rem, 5vw, 3.5rem)", color: "var(--cream)" }}>
            &ldquo;The Dreamiest Cafe in Siliguri.&rdquo;
          </p>
        </FU>
      </div>
    </FI>
  );
}

/* ─────────────────────────────────────────────────────────────
   MENU
───────────────────────────────────────────────────────────── */
function Menu() {
  const [active, setActive] = useState(0);
  return (
    <section id="menu" style={{ background: "var(--bg-light)", padding: "8rem 1.5rem" }}>
      <div className="container">
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>Our Food</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "0.6rem" }}>The Menu</h2></FU>
        <FU delay={0.1}><p style={{ textAlign: "center", color: "var(--text-dim)", fontSize: "0.82rem", marginBottom: "3.5rem", letterSpacing: "0.05em" }}>Prices are approximate. Please confirm when you visit.</p></FU>

        {/* Joined tabs */}
        <FU delay={0.15} style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", marginBottom: "3rem" }}>
          {menu.sections.map((s, i) => (
            <button key={s.title} onClick={() => setActive(i)} id={`menu-tab-${i}`}
              style={{
                background: active === i ? "var(--gold)" : "transparent",
                color: active === i ? "var(--bg)" : "var(--cream-dim)",
                border: "1px solid rgba(201,169,110,0.25)",
                borderRight: i < menu.sections.length - 1 ? "none" : "1px solid rgba(201,169,110,0.25)",
                padding: "0.7rem 1.5rem", cursor: "pointer",
                fontFamily: "var(--font-body)", fontSize: "0.7rem",
                letterSpacing: "0.14em", textTransform: "uppercase", transition: "all 0.3s",
              }}>
              {s.title}
            </button>
          ))}
        </FU>

        <AnimatePresence mode="wait">
          <motion.div key={active}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: EASE }}
            style={{ maxWidth: "700px", margin: "0 auto", border: "1px solid rgba(201,169,110,0.15)", background: "var(--bg-card)" }}>
            {menu.sections[active].items.map((item, idx) => (
              <motion.div key={item.name}
                initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.07, duration: 0.45, ease: EASE }}
                style={{
                  display: "flex", justifyContent: "space-between", alignItems: "baseline",
                  padding: "1.6rem 2.5rem", gap: "1.5rem",
                  borderBottom: idx < menu.sections[active].items.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                }}>
                <div>
                  <div className="display" style={{ fontSize: "1.2rem", color: "var(--cream)", marginBottom: "0.3rem" }}>{item.name}</div>
                  <div style={{ color: "var(--text-dim)", fontSize: "0.85rem" }}>{item.description}</div>
                </div>
                <div className="display" style={{ color: "var(--gold)", fontSize: "1.15rem", whiteSpace: "nowrap", flexShrink: 0 }}>{item.price}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <FU delay={0.3} style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer"
            className="btn-primary" id="menu-reserve-btn">Reserve Your Table</a>
        </FU>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   GALLERY — editorial grid
───────────────────────────────────────────────────────────── */
function Gallery() {
  return (
    <section id="gallery" style={{ background: "var(--bg)", padding: "8rem 0 0" }}>
      <div style={{ padding: "0 1.5rem" }} className="container">
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>The Space</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "4rem" }}>Beautiful by design.</h2></FU>
      </div>

      {/* Edge-to-edge grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gridAutoRows: "260px",
        gap: "3px",
      }}>
        {galleryImages.map((src, i) => (
          <motion.div key={src}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: "easeOut" }}
            style={{
              overflow: "hidden", position: "relative",
              gridColumn: i === 0 ? "1 / 2" : i === 3 ? "2 / 4" : i === 6 ? "1 / 3" : "auto",
              gridRow:   i === 0 ? "1 / 3" : undefined,
              background: "var(--bg-card)",
            }}>
            <Image src={src} alt={`ELISAA ${i + 1}`} fill quality={90}
              style={{ objectFit: "cover", transition: "transform 0.7s cubic-bezier(0.16,1,0.3,1)" }}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="gzoom"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}/>
          </motion.div>
        ))}
      </div>

      <FU delay={0.2} style={{ textAlign: "center", padding: "3.5rem 1.5rem" }}>
        <a href={brand.instagram} target="_blank" rel="noopener noreferrer"
          className="btn-outline" id="gallery-ig-btn">More on Instagram</a>
      </FU>

      <style>{`.gzoom:hover { transform: scale(1.06); }`}</style>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   REELS SECTION — tappable phone-format videos
───────────────────────────────────────────────────────────── */
function ReelCard({ reel, index }: { reel: typeof reels[0]; index: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    if (!ref.current) return;
    if (playing) { ref.current.pause(); setPlaying(false); }
    else { ref.current.play(); setPlaying(true); }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, delay: index * 0.09, ease: EASE }}
      onClick={toggle}
      style={{ flexShrink: 0, width: "210px", cursor: "pointer" }}>
      <div style={{
        position: "relative", borderRadius: "2px", overflow: "hidden",
        aspectRatio: "9 / 16", background: "var(--bg-card)",
        border: "1px solid rgba(201,169,110,0.12)",
      }}>
        <video ref={ref} src={reel.src} poster={reel.poster}
          muted loop playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}/>
        <AnimatePresence>
          {!playing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{
                position: "absolute", inset: 0,
                background: "rgba(8,8,7,0.35)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "50%",
                background: "rgba(201,169,110,0.9)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--bg)">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p style={{ marginTop: "0.9rem", color: "var(--cream-dim)", fontSize: "0.82rem", lineHeight: 1.55 }}>
        {reel.caption}
      </p>
    </motion.div>
  );
}

function Reels() {
  return (
    <section id="reels" style={{ background: "var(--bg-light)", padding: "8rem 0 4rem" }}>
      <div style={{ padding: "0 1.5rem" }} className="container">
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>On Our Feed</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "1rem" }}>Watch before you visit.</h2></FU>
        <FU delay={0.1}><p style={{ textAlign: "center", color: "var(--cream-dim)", maxWidth: "460px", margin: "0 auto 3.5rem", lineHeight: 1.7 }}>Tap any reel to play it. Scroll right to see more.</p></FU>
      </div>

      <div style={{
        display: "flex", gap: "1.2rem",
        overflowX: "auto", padding: "0.5rem 1.5rem 1.5rem",
        scrollbarWidth: "thin", scrollbarColor: "rgba(201,169,110,0.25) transparent",
      }}>
        {reels.map((r, i) => <ReelCard key={r.src} reel={r} index={i}/>)}
      </div>

      <FU delay={0.2} style={{ textAlign: "center", marginTop: "2.5rem", padding: "0 1.5rem" }}>
        <a href={brand.instagram} target="_blank" rel="noopener noreferrer"
          className="btn-outline" id="reels-ig-btn">Follow @elisaa.siliguri</a>
      </FU>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────────────────────────── */
function Testimonials() {
  return (
    <section style={{ background: "var(--bg)", padding: "8rem 1.5rem" }}>
      <div className="container">
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>What People Say</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "4rem" }}>Guests remember every detail.</h2></FU>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1px", border: "1px solid rgba(201,169,110,0.12)" }}>
          {testimonials.map((t, i) => (
            <FU key={i} delay={i * 0.12} style={{
              padding: "3rem 2.5rem", background: "var(--bg-card)",
              borderRight: i < testimonials.length - 1 ? "1px solid rgba(201,169,110,0.12)" : "none",
              position: "relative",
            }}>
              <span style={{
                fontFamily: "var(--font-display)", fontSize: "5rem", lineHeight: 0.8,
                color: "rgba(201,169,110,0.1)", position: "absolute", top: "1.5rem", left: "2rem",
              }}>"</span>
              <p className="display-italic" style={{ fontSize: "1.15rem", color: "var(--cream)", lineHeight: 1.7, marginBottom: "1.8rem", paddingTop: "1.5rem" }}>{t.quote}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "28px", height: "1px", background: "var(--gold)", flexShrink: 0 }}/>
                <div>
                  <div style={{ color: "var(--cream)", fontSize: "0.88rem", fontWeight: 500 }}>{t.name}</div>
                  <div style={{ color: "var(--text-dim)", fontSize: "0.72rem", letterSpacing: "0.1em" }}>{t.source}</div>
                </div>
              </div>
            </FU>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FAQ
───────────────────────────────────────────────────────────── */
function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section style={{ background: "var(--bg-light)", padding: "8rem 1.5rem" }}>
      <div className="container" style={{ maxWidth: "740px" }}>
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>Good to Know</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "4rem" }}>Questions, answered.</h2></FU>

        {faqs.map((faq, i) => (
          <FU key={faq.q} delay={i * 0.07}
            style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <button onClick={() => setOpen(open === i ? null : i)} id={`faq-${i}`}
              style={{
                width: "100%", background: "none", border: "none", cursor: "pointer",
                padding: "1.6rem 0", display: "flex", justifyContent: "space-between",
                alignItems: "center", gap: "1rem", textAlign: "left",
              }}>
              <span className="display" style={{ fontSize: "1.15rem", color: "var(--cream)" }}>{faq.q}</span>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.25 }}
                style={{ color: "var(--gold)", fontSize: "1.5rem", flexShrink: 0, lineHeight: 1 }}>+</motion.span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  style={{ overflow: "hidden", color: "var(--cream-dim)", paddingBottom: "1.6rem", lineHeight: 1.85 }}>
                  {faq.a}
                </motion.p>
              )}
            </AnimatePresence>
          </FU>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   CONTACT
───────────────────────────────────────────────────────────── */
function Contact() {
  const cards = [
    { icon: "📞", label: "Call or WhatsApp",  main: brand.phone, mainHref: brand.phoneLink, btn: "Open WhatsApp",      btnHref: brand.whatsapp, id: "wa" },
    { icon: "📍", label: "Location",           main: "Siliguri",  mainHref: brand.mapLink,   btn: "Open in Maps",       btnHref: brand.mapLink,  id: "map" },
    { icon: "✨", label: "Stay Curious",       main: undefined,   mainHref: undefined,        btn: "@elisaa.siliguri",   btnHref: brand.instagram, id: "ig",
      sub: "New dishes, behind-the-scenes moments, and beautiful surprises. All on our Instagram." },
  ];

  return (
    <section id="contact" style={{ background: "var(--bg-card)", padding: "8rem 1.5rem" }}>
      <div className="container">
        <FI><p className="caption" style={{ textAlign: "center", marginBottom: "1.2rem" }}>Visit Us</p></FI>
        <FU><h2 className="display" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", textAlign: "center", color: "var(--cream)", marginBottom: "0.8rem" }}>Come as you are.</h2></FU>
        <FU delay={0.1}><p className="display-italic" style={{ textAlign: "center", color: "var(--gold)", fontSize: "1.4rem", marginBottom: "5rem" }}>A table is always waiting.</p></FU>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1px", border: "1px solid rgba(201,169,110,0.12)", maxWidth: "960px", margin: "0 auto" }}>
          {cards.map((c, i) => (
            <FU key={c.id} delay={i * 0.12} style={{
              background: "var(--bg-light)", padding: "3rem 2.5rem", textAlign: "center",
              borderRight: i < cards.length - 1 ? "1px solid rgba(201,169,110,0.12)" : "none",
            }}>
              <div style={{ fontSize: "2.2rem", marginBottom: "1.2rem" }}>{c.icon}</div>
              <p className="caption" style={{ marginBottom: "1rem" }}>{c.label}</p>
              {c.main && (
                <a href={c.mainHref!} style={{ display: "block", fontFamily: "var(--font-display)", fontSize: "1.6rem", color: "var(--cream)", textDecoration: "none", marginBottom: "2rem" }}
                  id={`contact-${c.id}-main`}>{c.main}</a>
              )}
              {c.sub && <p style={{ color: "var(--cream-dim)", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: "2rem" }}>{c.sub}</p>}
              {!c.main && !c.sub && <div style={{ marginBottom: "2rem" }}/>}
              <a href={c.btnHref} target={c.btnHref.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer" className="btn-outline"
                style={{ width: "100%", justifyContent: "center" }} id={`contact-${c.id}-btn`}>
                {c.btn}
              </a>
            </FU>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{
      background: "var(--bg)", borderTop: "1px solid rgba(201,169,110,0.1)",
      padding: "4rem 2rem", textAlign: "center",
    }}>
      <div className="display" style={{ fontSize: "2.2rem", letterSpacing: "0.35em", color: "var(--gold)", marginBottom: "0.5rem" }}>ELISAA</div>
      <p className="display-italic" style={{ color: "var(--text-dim)", fontSize: "1rem", marginBottom: "2.5rem" }}>All Day Dining · Siliguri</p>
      <div style={{ display: "flex", gap: "2.5rem", justifyContent: "center", marginBottom: "3rem", flexWrap: "wrap" }}>
        {[["Instagram", brand.instagram], ["WhatsApp", brand.whatsapp], ["Call Us", brand.phoneLink]].map(([label, href]) => (
          <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer" className="nav-link" id={`footer-${label}`}>{label}</a>
        ))}
      </div>
      <div style={{ width: "100%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(201,169,110,0.25), transparent)" }}/>
      <p style={{ color: "var(--text-dim)", fontSize: "0.72rem", marginTop: "2rem", letterSpacing: "0.1em" }}>
        © {new Date().getFullYear()} ELISAA · All rights reserved
      </p>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   WHATSAPP FAB
───────────────────────────────────────────────────────────── */
function WhatsAppFAB() {
  return (
    <motion.a href={brand.whatsapp} target="_blank" rel="noopener noreferrer"
      id="whatsapp-fab" aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, type: "spring", stiffness: 200, damping: 18 }}
      whileHover={{ scale: 1.12 }}
      style={{
        position: "fixed", bottom: "2rem", right: "1.5rem",
        width: "58px", height: "58px", borderRadius: "50%",
        background: "#25d366", display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 24px rgba(37,211,102,0.45)", zIndex: 999, textDecoration: "none",
      }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </motion.a>
  );
}

/* ─────────────────────────────────────────────────────────────
   PAGE
───────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IntroStrip />
        <Experience />
        <PhotoBreak />
        <Menu />
        <Gallery />
        <Reels />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
