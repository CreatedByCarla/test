"use client";

import { motion, type TargetAndTransition, type Transition } from "framer-motion";

export type DoodleShape = "squiggle" | "dashedCircle" | "spiral" | "blob";
export type DoodleMotionType = "float" | "wobble" | "spin" | "none";

const SHAPES: Record<DoodleShape, React.ReactNode> = {
  squiggle: (
    <path
      d="M4 30 C 14 6, 24 54, 34 30 S 54 6, 60 30"
      fill="none"
      strokeWidth="3"
      strokeLinecap="round"
    />
  ),
  dashedCircle: (
    <circle
      cx="32"
      cy="32"
      r="26"
      fill="none"
      strokeWidth="3"
      strokeDasharray="6 8"
      strokeLinecap="round"
    />
  ),
  spiral: (
    <path
      d="M32 32 C 32 22, 22 22, 22 32 C 22 46, 42 46, 42 28 C 42 8, 14 8, 14 32"
      fill="none"
      strokeWidth="3"
      strokeLinecap="round"
    />
  ),
  blob: (
    <path
      d="M14 22 C 10 8, 38 4, 48 16 C 58 28, 52 50, 36 54 C 18 58, 4 44, 14 22 Z"
      fill="none"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  ),
};

const MOTION_PRESETS: Record<
  Exclude<DoodleMotionType, "none">,
  { animate: TargetAndTransition; transition: Transition }
> = {
  float: {
    animate: { y: [0, -10, 0] },
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
  wobble: {
    animate: { rotate: [-4, 4, -4] },
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
  spin: {
    animate: { rotate: 360 },
    transition: { duration: 18, repeat: Infinity, ease: "linear" },
  },
};

interface DoodleProps {
  shape?: DoodleShape;
  motionType?: DoodleMotionType;
  color?: string;
  size?: number;
  className?: string;
}

export default function Doodle({
  shape = "squiggle",
  motionType = "float",
  color = "currentColor",
  size = 64,
  className = "",
}: DoodleProps) {
  const preset = motionType === "none" ? null : MOTION_PRESETS[motionType];

  return (
    <motion.svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      stroke={color}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      animate={preset?.animate}
      transition={preset?.transition}
    >
      {SHAPES[shape]}
    </motion.svg>
  );
}
