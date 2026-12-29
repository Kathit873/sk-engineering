import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useScroll,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, Calendar, Phone } from "lucide-react";
import { CONTACT, getCallUrl, getWhatsAppUrl } from "../../data/skData";
import { WhatsAppIcon } from "../WhatsAppIcon";

export interface TunnelItem {
  src: string;
  title: string;
  tag: string;
}

const DEFAULT_ITEMS: TunnelItem[] = [
  { src: "/images/real-industrial-floor.webp", title: "Industrial Concrete Floor", tag: "PU & Epoxy" },
  { src: "/images/real-exterior-paint.webp", title: "Weatherproof Exterior Paint", tag: "Facade Coating" },
  { src: "/images/real-terrace-waterproofing.webp", title: "Terrace Waterproofing", tag: "New-Build" },
  { src: "/images/real-slab-repair.webp", title: "RCC Slab Rehabilitation", tag: "Structural Rehab" },
  { src: "/images/real-column-jacketing.webp", title: "Column Jacketing", tag: "Strengthening" },
  { src: "/images/real-building-scaffolding.webp", title: "Scaffolding & Assessment", tag: "30,000+ sq. ft." },
  { src: "/images/real-leakage-solutions.webp", title: "Leakage Solutions", tag: "Waterproofing" },
  { src: "/images/real-beam-addition.webp", title: "Beam & Masonry Works", tag: "Civil Works" },
  { src: "/images/real-column-rebar.webp", title: "Rebar Exposure & Fixing", tag: "BOSCH & HILTI" },
];

interface TunnelCardData {
  item: TunnelItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

function buildCards(items: TunnelItem[]): TunnelCardData[] {
  return items.map((item, i) => {
    const goldenAngle = i * 137.5 * (Math.PI / 180);
    const radiusFactorX = 0.3 + (i % 3) * 0.075;
    const radiusFactorY = 0.25 + (i % 2) * 0.085;
    return {
      item,
      angleCos: Math.cos(goldenAngle),
      angleSin: Math.sin(goldenAngle),
      radiusFactorX,
      radiusFactorY,
      rotationZ: (i % 2 === 0 ? 1 : -1) * (2.5 + (i % 4) * 1.5),
      index: i,
    };
  });
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
}

function TunnelCard({ card, progress, pointer, total, stage }: TunnelCardProps) {
  const staggerSpan = 0.5;
  const start = (card.index / Math.max(total - 1, 1)) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1150 : -1650;
  const nearZ = stage.isMobile ? 320 : 480;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(localProgress, [0, 0.18, 0.8, 0.98], [0, 1, 1, 0]);

  const cardWidth = stage.isMobile
    ? Math.max(138, Math.min(185, stage.width * 0.42))
    : Math.max(195, Math.min(285, stage.width * 0.19));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 16 : 42;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  return (
    <motion.a
      href="#projects"
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
      }}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none cursor-pointer focus:outline-none"
      aria-label={`View ${card.item.title}`}
    >
      <div className="group relative h-full w-full overflow-hidden bg-[#0E2547] shadow-[0_24px_60px_rgba(0,8,24,0.75)] ring-1 ring-white/20 transition-all duration-300 hover:ring-[#3EA6FF]">
        <img
          src={card.item.src}
          alt={card.item.title}
          draggable={false}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061326]/90 via-[#081931]/15 to-transparent flex flex-col justify-end p-4 sm:p-5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3EA6FF]">
            {card.item.tag}
          </span>
          <span className="mt-1 font-display text-xs sm:text-sm font-medium text-white leading-snug">
            {card.item.title}
          </span>
        </div>
      </div>
    </motion.a>
  );
}

export interface PerspectiveTunnelHeroProps {
  items?: TunnelItem[];
  onOpenBooking?: () => void;
}

export default function PerspectiveTunnelHero({
  items = DEFAULT_ITEMS,
  onOpenBooking,
}: PerspectiveTunnelHeroProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const cards = buildCards(items);

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Native page-scroll driven progress so users smoothly fly through all 9 real photos
  // and then continue effortlessly into Practice, Services, Infrastructure & Projects.
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.0005,
  });

  const pointer = useCameraParallax(!reduce);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.04, 1.12]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.95, 0.7]);
  const promptOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);
  const progressWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="top"
      ref={wrapperRef}
      className={reduce ? "relative bg-[#081931]" : "relative h-[250svh] bg-[#081931]"}
    >
      <div
        className={`${
          reduce ? "min-h-[100svh]" : "sticky top-0 h-[100svh]"
        } w-full overflow-hidden bg-[#081931] text-white select-none flex items-center justify-center pt-20`}
        style={{
          perspective: stage.isMobile ? "880px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Subtle Architectural Drafting Dot Grid + Deep Azure Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage: "radial-gradient(rgba(62,166,255,0.45) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, #000 50%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 72% 72% at 50% 50%, #000 50%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(0,119,230,0.22) 0%, rgba(8,25,49,0) 68%)",
          }}
        />

        {/* Quiet Structural Depth Guides */}
        <div className="pointer-events-none absolute h-[46vmin] w-[46vmin] rounded-full border border-[#3EA6FF]/15" />
        <div className="pointer-events-none absolute h-[74vmin] w-[74vmin] rounded-full border border-dashed border-white/10" />

        {/* 3D Z-Space Corridor (skipped under prefers-reduced-motion) */}
        {!reduce && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            {cards.map((card) => (
              <TunnelCard
                key={card.item.src}
                card={card}
                progress={smoothProgress}
                pointer={pointer}
                total={cards.length}
                stage={stage}
              />
            ))}
          </div>
        )}

        {/* Central Anchor Headline & Immediate Action Controls */}
        <motion.div
          style={reduce ? undefined : { scale: titleScale, opacity: titleOpacity }}
          className="relative z-30 flex flex-col items-center text-center px-6 max-w-2xl"
        >
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-7 bg-[#3EA6FF]" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#3EA6FF]">
              S K Engineering · Surat
            </p>
            <span className="h-px w-7 bg-[#3EA6FF]" aria-hidden="true" />
          </div>

          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[1.03] text-[clamp(2.4rem,6vw,4.85rem)] text-white drop-shadow-[0_12px_40px_rgba(6,19,38,0.85)]">
            Engineering the past,{" "}
            <span className="text-[#3EA6FF]">present</span> and beyond.
          </h1>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#D2E1F4] drop-shadow-[0_6px_24px_rgba(6,19,38,0.9)]">
            Structural rehabilitation, injection grouting, waterproofing systems, industrial flooring, and protective coatings.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 bg-[#0077E6] hover:bg-[#1A8BFF] text-white px-6 py-3.5 text-sm font-medium transition-colors shadow-[0_10px_30px_rgba(0,119,230,0.4)] cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              Book a Site Visit
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#081931]/90 hover:bg-white text-white hover:text-[#081931] border border-white/30 px-5 py-3.5 text-sm font-medium transition-colors backdrop-blur-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={getCallUrl()}
              className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-[#3EA6FF] px-2 py-2 transition-colors drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)]"
            >
              <Phone className="h-4 w-4 text-[#3EA6FF]" />
              {CONTACT.whatsappDisplay}
            </a>
          </div>
        </motion.div>

        {/* Bottom Scroll Prompt, Depth Progress & Quick Skip */}
        <div className="pointer-events-none absolute bottom-6 inset-x-6 sm:inset-x-10 z-30 flex items-end justify-between gap-4">
          <div className="hidden sm:flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-white/65">
            <span>Site Archive</span>
            <div className="w-24 h-[2px] bg-white/15 overflow-hidden">
              <motion.div style={{ width: progressWidth }} className="h-full bg-[#3EA6FF]" />
            </div>
          </div>

          <motion.div
            style={reduce ? undefined : { opacity: promptOpacity }}
            className="flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/75 mx-auto sm:mx-0"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={reduce ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#3EA6FF]" />
            </motion.span>
          </motion.div>

          <a
            href="#services"
            className="pointer-events-auto hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75 hover:text-[#3EA6FF] border-b border-white/25 hover:border-[#3EA6FF] pb-0.5 transition-colors"
          >
            Skip to Services
          </a>
        </div>
      </div>
    </section>
  );
}
