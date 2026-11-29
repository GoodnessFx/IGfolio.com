import { useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "../lib/motion";
import { IG_G_INNER_PATH, IG_LOGO_PATH, IGMark } from "./IGMark";

const SPLASH_DURATION = 2.8;
const splashVideo = new URL("../ig-ad-eth-security-tech-finance website splashscreen.mp4", import.meta.url).href;

interface SplashProps {
  onComplete: () => void;
  onReveal: () => void;
}

export default function Splash({ onComplete, onReveal }: SplashProps) {
  const reduceMotion = useReducedMotion();
  const splashRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const logoRef = useRef<SVGSVGElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const sweepRef = useRef<SVGRectElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const completedRef = useRef(false);
  const finishRef = useRef<() => void>(() => {});

  useLayoutEffect(() => {
    const splash = splashRef.current;
    if (!splash) return;

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousBodyPadding = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;

    const unlock = () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPadding;
    };

    let timeline: gsap.core.Timeline | null = null;

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      videoRef.current?.pause();
      unlock();
      onReveal();
      onComplete();
    };
    finishRef.current = finish;

    if (reduceMotion) {
      onReveal();
      timeline = gsap.timeline({ delay: 0.08, onComplete: finish }).to(splash, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      return () => {
        timeline?.kill();
        unlock();
      };
    }

    const stage = stageRef.current;
    const media = mediaRef.current;
    const video = videoRef.current;
    const logo = logoRef.current;
    const bloom = bloomRef.current;
    const skip = skipRef.current;
    const sweep = sweepRef.current;
    const turbulence = turbulenceRef.current;
    const displacement = displacementRef.current;

    if (!stage || !media || !video || !logo || !bloom || !skip || !sweep || !turbulence || !displacement) {
      unlock();
      return;
    }

    let cancelled = false;
    let videoReady = Boolean(video && video.readyState >= 2);
    let videoStarted = false;
    let readyTimer = 0;

    const playVideo = (timelineTime = 0) => {
      if (!video || !videoReady || videoStarted || cancelled || completedRef.current) return;
      videoStarted = true;

      try {
        const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : SPLASH_DURATION;
        const playbackRate = duration / SPLASH_DURATION;
        video.currentTime = Math.min(timelineTime * playbackRate, Math.max(duration - 0.05, 0));
        video.playbackRate = playbackRate;
        gsap.set(video, { opacity: 1 });
        void video.play().catch(() => {
          videoStarted = false;
          gsap.set(video, { opacity: 0 });
        });
      } catch {
        videoStarted = false;
        gsap.set(video, { opacity: 0 });
      }
    };

    const handleVideoReady = () => {
      videoReady = true;
      playVideo(timeline?.time() ?? 0);
    };

    const handleVideoError = () => {
      videoReady = false;
      if (video) gsap.set(video, { opacity: 0 });
    };

    video.addEventListener("canplay", handleVideoReady);
    video.addEventListener("error", handleVideoError);

    const start = () => {
      if (cancelled || completedRef.current) return;

      const maxReveal = Math.hypot(window.innerWidth / 2, window.innerHeight / 2) + 24;
      gsap.set(stage, { "--reveal": "0px" });
      gsap.set(media, { scale: 1 });
      gsap.set(video, { opacity: 0 });
      gsap.set(logo, { opacity: 0, scale: 0.94, filter: "blur(10px)" });
      gsap.set(bloom, { opacity: 0, scale: 0.76 });
      gsap.set(sweep, { attr: { x: -160 } });
      gsap.set(turbulence, { attr: { baseFrequency: "0.006 0.009" } });
      gsap.set(displacement, { attr: { scale: 0 } });

      if (videoReady) playVideo(0);

      timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: finish,
      });

      timeline
        .to(bloom, { opacity: 0.82, scale: 1, duration: 0.9 }, 0.3)
        .to(logo, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.9 }, 0.3)
        .to(sweep, { attr: { x: 370 }, duration: 1.15, ease: "power1.inOut" }, 0.35)
        .to(displacement, { attr: { scale: 8 }, duration: 0.28, repeat: 1, yoyo: true }, 1.2)
        .to(
          turbulence,
          { attr: { baseFrequency: "0.018 0.026" }, duration: 0.3, repeat: 1, yoyo: true },
          1.2,
        )
        .to(bloom, { opacity: 1, scale: 1.18, duration: 0.42 }, 1.46)
        .to(media, { scale: 1.08, duration: 0.9, ease: "power1.inOut" }, 1.9)
        .call(onReveal, [], 2.15)
        .to(stage, { "--reveal": `${maxReveal}px`, duration: 0.65, ease: "power2.inOut" }, 2.15)
        .to(video, { opacity: 0, duration: 0.3 }, 2.3)
        .to(logo, { opacity: 0, scale: 1.12, duration: 0.42 }, 2.28)
        .to(bloom, { opacity: 0, duration: 0.3 }, 2.35)
        .to(skip, { opacity: 0, duration: 0.18 }, 2.42);
    };

    const fontReady = document.fonts?.ready ?? Promise.resolve();
    const heroImages = Array.from(document.querySelectorAll<HTMLImageElement>(".hero-mark img")).map((image) =>
      image.decode().catch(() => undefined),
    );
    const assetsReady = Promise.all([fontReady, ...heroImages]);
    const readyFallback = new Promise<void>((resolve) => {
      readyTimer = window.setTimeout(resolve, 650);
    });

    void Promise.race([assetsReady, readyFallback]).then(start);

    return () => {
      cancelled = true;
      window.clearTimeout(readyTimer);
      video.pause();
      video.removeEventListener("canplay", handleVideoReady);
      video.removeEventListener("error", handleVideoError);
      timeline?.kill();
      unlock();
    };
  }, [onComplete, onReveal, reduceMotion]);

  if (reduceMotion) {
    return (
      <div ref={splashRef} className="splash-reduced" role="status" aria-label="Loading portfolio">
        <IGMark className="splash-reduced-logo" />
        <button ref={skipRef} className="splash-skip" type="button" onClick={() => finishRef.current()}>
          Skip intro
        </button>
      </div>
    );
  }

  return (
    <div ref={splashRef} className="splash" role="status" aria-label="Loading portfolio">
      <div ref={stageRef} className="splash-stage" aria-hidden="true">
        <div ref={mediaRef} className="splash-media">
          <video
            ref={videoRef}
            className="splash-video"
            src={splashVideo}
            muted
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            tabIndex={-1}
          />
          <div ref={bloomRef} className="splash-bloom" />

          <svg ref={logoRef} className="splash-logo" viewBox="0 0 350 314" fill="none">
            <defs>
              <linearGradient id="splash-rim-gradient" x1="34" y1="50" x2="312" y2="292" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.42" />
                <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="0.58" stopColor="#EDEDF2" stopOpacity="0.72" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id="splash-sweep-gradient" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
              <mask id="splash-sweep-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="350" height="314">
                <rect width="350" height="314" fill="#000000" />
                <rect ref={sweepRef} x="-160" y="0" width="120" height="314" fill="url(#splash-sweep-gradient)" />
              </mask>
              <filter id="splash-liquid" x="-30%" y="-30%" width="160%" height="160%">
                <feTurbulence
                  ref={turbulenceRef}
                  type="fractalNoise"
                  baseFrequency="0.006 0.009"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap
                  ref={displacementRef}
                  in="SourceGraphic"
                  in2="noise"
                  scale="0"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              <filter id="splash-bloom-4" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
              <filter id="splash-bloom-12" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="12" />
              </filter>
              <filter id="splash-bloom-28" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="28" />
              </filter>
            </defs>

            <g opacity="0.2" filter="url(#splash-bloom-4)" style={{ mixBlendMode: "screen" }}>
              <path d={IG_LOGO_PATH} fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
            </g>
            <g opacity="0.12" filter="url(#splash-bloom-12)" style={{ mixBlendMode: "screen" }}>
              <path d={IG_LOGO_PATH} fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
            </g>
            <g opacity="0.07" filter="url(#splash-bloom-28)" style={{ mixBlendMode: "screen" }}>
              <path d={IG_LOGO_PATH} fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinejoin="round" />
            </g>

            <g filter="url(#splash-liquid)">
              <path
                d={IG_LOGO_PATH}
                fill="#000000"
                fillRule="evenodd"
                stroke="url(#splash-rim-gradient)"
                strokeWidth="1.5"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <g mask="url(#splash-sweep-mask)" opacity="0.9" style={{ mixBlendMode: "screen" }}>
                <path d={IG_LOGO_PATH} fill="#FFFFFF" fillRule="evenodd" opacity="0.12" />
                <path
                  d={IG_LOGO_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={IG_G_INNER_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            </g>
          </svg>
        </div>
      </div>

      <button ref={skipRef} className="splash-skip" type="button" onClick={() => finishRef.current()}>
        Skip intro
      </button>
    </div>
  );
}
