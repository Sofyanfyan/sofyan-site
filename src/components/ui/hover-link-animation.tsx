"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, type ValueAnimationTransition } from "motion/react";
import { cn } from "@/lib/utils";

type AllowedTag = "span" | "button" | "a";

interface HighlightHoverProps {
  children: React.ReactNode;
  as?: AllowedTag;
  className?: string;
  effect?: ValueAnimationTransition;
  highlightColor: string;
  barThickness?: number; // ratio relative to font size
  gapRatio?: number; // vertical gap relative to font size
  /** Enable subtle periodic highlight peek on touch devices (hover: none). @default false */
  autoPeekOnTouch?: boolean;
  /** Initial delay (ms) before the first peek after mount. @default 2300 */
  peekInitialDelayMs?: number;
  /** How long (ms) the highlight stays filled during a peek. @default 900 */
  peekDurationMs?: number;
  /** Interval (ms) between periodic peeks. @default 4200 */
  peekIntervalMs?: number;
  /** Delay (ms) before firing onClick on touch devices so the tap highlight reveal is visible. @default 0 */
  tapDelayMs?: number;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  href?: string;
}

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    () =>
      typeof window !== "undefined" ? window.matchMedia(query).matches : false,
    () => false
  );
}

export const Component = ({
  children,
  as: Tag = "span",
  className,
  effect = { type: "spring", stiffness: 260, damping: 24 },
  highlightColor,
  barThickness = 0.12,
  gapRatio = 0.03,
  autoPeekOnTouch = false,
  peekInitialDelayMs = 2300,
  peekDurationMs = 900,
  peekIntervalMs = 4200,
  tapDelayMs = 0,
  onClick,
  type = "button",
  href,
}: HighlightHoverProps) => {
  const elementRef = useRef<HTMLElement | null>(null);
  const tapLockRef = useRef(false);
  const tapTimeoutRef = useRef<number | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPeeking, setIsPeeking] = useState(false);
  const [isTapped, setIsTapped] = useState(false);

  const isTouchDevice = useMediaQuery("(hover: none)");
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)"
  );

  const setElementRef = useCallback((node: HTMLElement | null) => {
    elementRef.current = node;
  }, []);

  // Set dynamic CSS vars relative to computed font size
  useEffect(() => {
    const applyVars = () => {
      if (elementRef.current) {
        const size = parseFloat(getComputedStyle(elementRef.current).fontSize);
        elementRef.current.style.setProperty(
          "--hh-bar",
          `${size * barThickness}px`
        );
        elementRef.current.style.setProperty(
          "--hh-gap",
          `${size * gapRatio}px`
        );
      }
    };
    applyVars();
    window.addEventListener("resize", applyVars);
    return () => window.removeEventListener("resize", applyVars);
  }, [barThickness, gapRatio]);

  // Periodic Auto-Peek loop on touch-only devices
  useEffect(() => {
    if (!autoPeekOnTouch || !isTouchDevice || prefersReducedMotion || isTapped) {
      return;
    }

    let startTimer: number | null = null;
    let endTimer: number | null = null;
    let cancelled = false;

    const schedulePeek = (delayMs: number) => {
      startTimer = window.setTimeout(() => {
        if (cancelled) return;
        setIsPeeking(true);

        endTimer = window.setTimeout(() => {
          if (cancelled) return;
          setIsPeeking(false);
          const restMs = Math.max(0, peekIntervalMs - peekDurationMs);
          schedulePeek(restMs);
        }, peekDurationMs);
      }, delayMs);
    };

    schedulePeek(peekInitialDelayMs);

    return () => {
      cancelled = true;
      if (startTimer !== null) window.clearTimeout(startTimer);
      if (endTimer !== null) window.clearTimeout(endTimer);
    };
  }, [
    autoPeekOnTouch,
    isTouchDevice,
    prefersReducedMotion,
    isTapped,
    peekInitialDelayMs,
    peekDurationMs,
    peekIntervalMs,
  ]);

  // Cleanup pending tap timeout on unmount
  useEffect(() => {
    return () => {
      if (tapTimeoutRef.current !== null) {
        window.clearTimeout(tapTimeoutRef.current);
      }
    };
  }, []);

  const handlePointerEnter: React.PointerEventHandler<HTMLElement> = (e) => {
    if (e.pointerType === "mouse") {
      setIsHovered(true);
    }
  };

  const handlePointerLeave: React.PointerEventHandler<HTMLElement> = (e) => {
    if (e.pointerType === "mouse") {
      setIsHovered(false);
    }
  };

  const handleClick: React.MouseEventHandler<HTMLElement> = (e) => {
    if (!onClick) return;

    if (isTouchDevice && !prefersReducedMotion && tapDelayMs > 0) {
      if (tapLockRef.current) return;
      tapLockRef.current = true;
      setIsTapped(true);

      tapTimeoutRef.current = window.setTimeout(() => {
        tapLockRef.current = false;
        onClick(e);
      }, tapDelayMs);
      return;
    }

    onClick(e);
  };

  const activePeek =
    autoPeekOnTouch &&
    isTouchDevice &&
    !prefersReducedMotion &&
    !isTapped &&
    isPeeking;
  const isActive = isHovered || isFocused || activePeek || isTapped;

  const barAnim = {
    rest: { height: "var(--hh-bar)", transition: effect },
    hover: { height: "100%", transition: effect },
  };

  const textAnim = {
    rest: { color: "currentColor", transition: effect },
    hover: { color: highlightColor, transition: effect },
  };

  const sharedProps = {
    ref: setElementRef,
    initial: "rest" as const,
    animate: isActive ? ("hover" as const) : ("rest" as const),
    whileTap: prefersReducedMotion ? undefined : { scale: 0.96 },
    onPointerEnter: handlePointerEnter,
    onPointerLeave: handlePointerLeave,
    onFocus: () => setIsFocused(true),
    onBlur: () => setIsFocused(false),
    onClick: handleClick,
    className: cn(
      "relative inline-block cursor-pointer touch-manipulation select-none rounded-[2px] px-1 -mx-1",
      className
    ),
  };

  const content = (
    <>
      <motion.div
        aria-hidden="true"
        variants={barAnim}
        className="absolute inset-x-0 rounded-[2px] bg-current"
        style={{
          height: "var(--hh-bar)",
          bottom: "calc(-1 * var(--hh-gap))",
        }}
      />
      <motion.span variants={textAnim} className="relative text-current">
        {children}
      </motion.span>
    </>
  );

  if (Tag === "button") {
    return (
      <motion.button type={type} {...sharedProps}>
        {content}
      </motion.button>
    );
  }

  if (Tag === "a") {
    return (
      <motion.a href={href} {...sharedProps}>
        {content}
      </motion.a>
    );
  }

  return <motion.span {...sharedProps}>{content}</motion.span>;
};
