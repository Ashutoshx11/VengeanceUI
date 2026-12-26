"use client";

import React from "react";
import {
  motion,
  MotionProps,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

type AnimatedButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  MotionProps & {
    children?: React.ReactNode;
    as?: any;
  };

const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children = "Browse Components",
  className = "",
  as = "button",
  whileHover,
  whileTap,
  transition,
  ...rest
}) => {
  const shouldReduceMotion = useReducedMotion();
  const Component = (motion as any)[as] || motion.button;

  return (
    <Component
      {...rest}
      whileHover={
        shouldReduceMotion ? undefined : whileHover ?? { scale: 1.01 }
      }
      whileTap={
        shouldReduceMotion ? undefined : whileTap ?? { scale: 0.97 }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : transition ?? {
              type: "spring",
              stiffness: 500,
              damping: 30,
              mass: 0.5,
            }
      }
      className={cn(
        "group inline-flex items-center justify-center px-6 py-2 rounded-md relative overflow-hidden bg-background border border-border",
        "text-foreground font-medium transition-colors duration-[var(--vng-transition-speed,150ms)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        "[--shine:rgba(0,0,0,.66)] dark:[--shine:rgba(255,255,255,.66)]",
        className,
      )}
    >
      <motion.span
        className="tracking-wide font-light flex items-center justify-center h-full w-full relative z-10"
        style={{
          WebkitMaskImage:
            "linear-gradient(-75deg, white calc(var(--mask-x) + 20%), transparent calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))",
          maskImage:
            "linear-gradient(-75deg, white calc(var(--mask-x) + 20%), transparent calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))",
        }}
        initial={shouldReduceMotion ? false : { "--mask-x": "100%" }}
        animate={
          shouldReduceMotion ? undefined : { "--mask-x": "-100%" }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                repeat: Infinity,
                duration: 1,
                ease: "linear",
                repeatDelay: 1,
              }
        }
      >
        {children}
      </motion.span>

      <motion.span
        className="block absolute inset-0 rounded-md p-px"
        style={{
          background:
            "linear-gradient(-75deg, transparent 30%, var(--shine) 50%, transparent 70%)",
          backgroundSize: "200% 100%",
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
        }}
        initial={
          shouldReduceMotion
            ? false
            : { backgroundPosition: "100% 0", opacity: 0 }
        }
        animate={
          shouldReduceMotion
            ? undefined
            : { backgroundPosition: ["100% 0", "0% 0"], opacity: [0, 1, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: 1,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1,
              }
        }
      />
    </Component>
  );
};

export default AnimatedButton;
