"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        "a, button, [role='button'], [data-cursor='view'], [data-cursor='pointer']"
      );
      setIsPointer(Boolean(interactive));
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      style={{
        x: mouseX,
        y: mouseY,
      }}
      animate={{
        scale: isPressed ? 0.85 : isPointer ? 1.18 : 1,
        rotate: isPointer ? -8 : 0,
      }}
      transition={{ type: "spring", stiffness: 520, damping: 30, mass: 0.2 }}
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden md:block origin-top-left"
    >
      <svg
        width="36"
        height="40"
        viewBox="0 0 90 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="-translate-x-[6px] -translate-y-[5px] drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]"
      >
        <defs>
          <linearGradient
            id="emberIvoryBody"
            x1="12"
            y1="10"
            x2="78"
            y2="88"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5EBDC" />
            <stop offset="55%" stopColor="#E6D5BD" />
            <stop offset="100%" stopColor="#D5360C" />
          </linearGradient>
        </defs>

        <path
          d="M14.5 11.2
             C11.2 12.2 10.2 15.6 10.8 20.4
             L18.4 64.5
             C19.5 70.8 26.8 73.4 31.6 69.2
             L41.8 60.2
             L53.6 82.8
             C56.8 88.9 64.5 91.1 70.5 87.8
             C76.5 84.5 78.6 76.9 75.3 70.8
             L63.6 48.5
             L76.4 45.2
             C82.6 43.6 84.5 35.8 79.4 31.8
             L23.5 12.5
             C19.8 11.2 16.8 10.5 14.5 11.2 Z"
          fill="url(#emberIvoryBody)"
          stroke="#101010"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}
