import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export const TorqueBackground: React.FC = () => {
  const [isTouch, setIsTouch] = useState(false);

  const mouseX = useMotionValue(
    typeof window !== "undefined" ? window.innerWidth / 2 : 500
  );
  const mouseY = useMotionValue(
    typeof window !== "undefined" ? window.innerHeight / 2 : 400
  );

  const springConfig = { damping: 35, stiffness: 90 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkTouch = () => {
      setIsTouch(!window.matchMedia("(pointer: fine)").matches);
    };
    checkTouch();

    const handleMouseMove = (e: MouseEvent) => {
      if (!isTouch) {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", checkTouch);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", checkTouch);
    };
  }, [isTouch, mouseX, mouseY]);

  return (
    <div className="mesh-container bg-[#03080e]" aria-hidden="true">
      {/* Dynamic Ambient Ocean Blobs */}
      <div className="mesh">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>

      {/* Interactive Bioluminescent Cursor Light (Desktop) */}
      {!isTouch && (
        <motion.div
          className="b-mouse"
          style={{
            left: smoothX,
            top: smoothY,
          }}
        />
      )}

      {/* Ocean Abyssal Vignette */}
      <div className="vignette" />

      {/* Luxury Film Grain Texture */}
      <div className="grain" />
    </div>
  );
};
