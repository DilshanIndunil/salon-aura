"use client";

import React, { useEffect, useRef, useState } from "react";

/* =========================================================
   GLOBAL MOTION ENGINE (MAGNETIC BUTTONS + SCROLL PROGRESS)
   Matches naturals.lk exact pointer magnetic math on EVERY .btn & .pill-btn
   ========================================================= */
export function GlobalMotionEngine() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let activeBtn: HTMLElement | null = null;

    const onPointerMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        ".btn, .pill-btn"
      ) as HTMLElement | null;

      if (activeBtn && activeBtn !== target) {
        activeBtn.style.translate = "";
        activeBtn = null;
      }

      if (!target) return;
      activeBtn = target;
      const r = target.getBoundingClientRect();
      const dx = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1);
      const dy = ((e.clientY - r.top - r.height / 2) * 0.28).toFixed(1);
      target.style.translate = `${dx}px ${dy}px`;
    };

    const resetActive = () => {
      if (activeBtn) {
        activeBtn.style.translate = "";
        activeBtn = null;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", (e) => {
      if (!e.relatedTarget) resetActive();
    });
    window.addEventListener("scroll", resetActive, { passive: true });

    return () => {
      resetActive();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", resetActive);
    };
  }, []);

  return null;
}

/* 1. Top Glowing Scroll Progress Bar (requestAnimationFrame synced) */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct =
        scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      el.style.width = `${pct}%`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
}

/* 2. Hero Scroll-Out Stage (Drives exact --hp 0.000 -> 1.000 CSS variable) */
export function HeroScrollStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!ref.current) return;
      const h = ref.current.offsetHeight || window.innerHeight;
      const hp = Math.max(0, Math.min(1, window.scrollY / (h * 0.85)));
      ref.current.style.setProperty("--hp", hp.toFixed(3));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className={`home-hero ${className}`}>
      {children}
    </section>
  );
}

/* 3. Immersive Pinned Vision Stage (Drives --ve entrance 0->1 AND --ip pinned progress 0->1) */
export function ImmersiveVisionStage({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--ve", "1");
      el.style.setProperty("--ip", "1");
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;
      const r = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // --ve: smoothly reaches 1.0 BEFORE the section pins at top so text is 100% crisp white on arrival!
      const ve = Math.max(0, Math.min(1, (vh * 0.82 - r.top) / (vh * 0.58)));

      // --ip: smooth continuous zoom & letter-spacing progress across entry through sticky pin
      const total = Math.max(1, node.offsetHeight - vh * 0.75);
      const ip = Math.max(0, Math.min(1, (vh * 0.25 - r.top) / total));

      node.style.setProperty("--ve", ve.toFixed(3));
      node.style.setProperty("--ip", ip.toFixed(3));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="immersive">
      {children}
    </section>
  );
}

/* 4. Scroll-Triggered Staggered Reveal (exact translateY(32px) scale(.985)) */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

/* 5. Rounded-Inset Curtain Image Wipe (.wipe -> .wipe.in) */
export function WipeReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`wipe ${inView ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

/* 6. Split-Line Masked Heading Reveal (.ln > .ln-i, 0.11s stagger) */
export function SplitHeading({
  as = "h2",
  lines,
  className = "",
  accentLineIndex = 1,
  onDark = false,
  immediate = false,
}: {
  as?: "h1" | "h2" | "h3";
  lines: string[];
  className?: string;
  accentLineIndex?: number;
  onDark?: boolean;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  const Tag = as;
  const accentClass = onDark ? "display-accent-dark" : "display-accent";

  return (
    <Tag
      ref={ref}
      className={`${className} ${
        immediate ? "split-immediate" : visible ? "split-visible" : ""
      }`}
    >
      {lines.map((line, i) => (
        <span key={i} className="split-mask">
          <span
            className={`split-line ${i === accentLineIndex ? accentClass : ""}`}
            style={
              immediate
                ? { animationDelay: `${(0.12 + i * 0.11).toFixed(2)}s` }
                : { transitionDelay: `${(i * 0.11).toFixed(2)}s` }
            }
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/* 7. 3D Perspective Pointer-Tilt Card (exact naturals.lk rotateX(-y*3) rotateY(x*3) translateY(-3px)) */
export function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (
      !el ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg) translateY(-3px)`;
  };

  const handlePointerLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`visual-card ${className}`}
    >
      {children}
    </div>
  );
}

/* 8. Magnetic Wrapper (compatibility wrapper — global engine also handles every .btn & .pill-btn) */
export function MagneticWrap({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  return <span className={`inline-block ${className}`}>{children}</span>;
}

/* 9. Desktop Scroll Parallax + Ken Burns Image ([data-parallax]) with Mobile Portrait Support */
export function ParallaxImage({
  src,
  mobileSrc,
  alt,
  className = "",
  mobileClassName = "",
  factor = 0.035,
  kenBurns = "page",
}: {
  src: string;
  mobileSrc?: string;
  alt: string;
  className?: string;
  mobileClassName?: string;
  factor?: number;
  kenBurns?: "home" | "page" | "none";
}) {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (window.innerWidth < 941 || !imgRef.current) return;
      const parent = imgRef.current.parentElement;
      if (!parent) return;
      const r = parent.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      imgRef.current.style.transform = `translate3d(0, ${(r.top * factor).toFixed(1)}px, 0) scale(1.05)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [factor]);

  const kbClass =
    kenBurns === "home"
      ? "hero-kenburns"
      : kenBurns === "page"
        ? "page-hero-kenburns"
        : "";

  if (mobileSrc) {
    return (
      <>
        <img
          src={mobileSrc}
          alt={alt}
          className={`hero-bg md:hidden ${mobileClassName}`}
        />
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={`hero-bg hidden md:block ${kbClass} ${className}`}
        />
      </>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={`hero-bg ${kbClass} ${className}`}
    />
  );
}

/* 10. Scroll-Triggered Animated Count-Up Stat (1600ms cubic ease-out, SSR final value) */
export function CountUpNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1600;
          const start = performance.now();
          setVal(0);
          const step = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.55 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{val}</span>;
}
