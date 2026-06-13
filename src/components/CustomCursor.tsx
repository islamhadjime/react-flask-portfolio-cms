import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const over = () => setIsHovering(true);
    const out = () => setIsHovering(false);
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);

    document.querySelectorAll("a, button, [role='button'], input, textarea").forEach((el) => {
      el.addEventListener("mouseenter", over);
      el.addEventListener("mouseleave", out);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: isHovering ? 40 : 12,
          height: isHovering ? 40 : 12,
          background: isHovering
            ? "hsl(170 100% 50% / 0.15)"
            : "hsl(170 100% 50% / 0.8)",
          border: isHovering ? "1px solid hsl(170 100% 50% / 0.5)" : "none",
          mixBlendMode: "screen",
        }}
        animate={{
          x: pos.x - (isHovering ? 20 : 6),
          y: pos.y - (isHovering ? 20 : 6),
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full"
        style={{
          width: 30,
          height: 30,
          background: "hsl(260 100% 65% / 0.1)",
          border: "1px solid hsl(260 100% 65% / 0.15)",
        }}
        animate={{
          x: pos.x - 15,
          y: pos.y - 15,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 0.8 }}
      />
    </>
  );
};

export default CustomCursor;
