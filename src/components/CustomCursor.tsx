import { useEffect, useRef } from "react";
import "./CustomCursor.css";

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = -100;
    let y = -100;
    let ringX = x;
    let ringY = y;
    let frame = 0;

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      ringX += (x - ringX) * 0.16;
      ringY += (y - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animate);
    };

    const hover = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"], .cursor-pointer'
      );
      dot.classList.toggle("cursor-active", !!interactive);
      ring.classList.toggle("cursor-active", !!interactive);
    };

    const click = () => {
      dot.classList.remove("cursor-click");
      void dot.offsetWidth;
      dot.classList.add("cursor-click");
    };

    const leave = () => {
      dot.classList.add("cursor-hidden");
      ring.classList.add("cursor-hidden");
    };

    const enter = () => {
      dot.classList.remove("cursor-hidden");
      ring.classList.remove("cursor-hidden");
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", hover);
    window.addEventListener("pointerdown", click);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", hover);
      window.removeEventListener("pointerdown", click);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
};

export default CustomCursor;
